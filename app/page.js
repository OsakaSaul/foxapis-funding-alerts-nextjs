import { newRaises, usd } from "../lib/foxapis";

// One FoxAPIs call at most an hour, however many people open the page.
export const revalidate = 3600;

export default async function Page() {
  let data = null, problem = "";
  try { data = await newRaises({ days: 7, limit: 10 }); } catch (e) { problem = e.message; }

  return (
    <main>
      <h1>Funding alerts</h1>
      <p className="lede">New private raises filed with the SEC (Form D) in the last 7 days, from FoxAPIs. Each row links the filing it comes from.</p>
      {problem ? <p className="problem">{problem}</p> : (
        <table>
          <thead><tr><th>Company</th><th>Where</th><th>Industry</th><th>Offering</th><th>Sold so far</th><th>Filed</th><th>Filing</th></tr></thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.accession}>
                <td>{r.issuer}{r.first_form_d_in_our_records ? <span className="tag" title="First Form D we hold for this company"> new</span> : null}</td>
                <td>{r.city}, {r.state}</td>
                <td>{r.industry}</td>
                <td>{usd(r.offering_usd)}</td>
                <td>{usd(r.sold_usd)}</td>
                <td>{r.filed}</td>
                <td><a href={r.source_url} target="_blank" rel="noopener noreferrer">SEC filing</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="note">Data: <a href="https://foxapis.com" target="_blank" rel="noopener noreferrer">FoxAPIs</a>. A Form D is a notice, not a funding announcement: check the filing before you rely on a figure.</p>
    </main>
  );
}
