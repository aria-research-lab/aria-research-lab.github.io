---
layout: page
project_id: neural-dual-bounds
title: "Neural Dual Bounds"
subtitle: Valid-by-Construction JGLP Warm-Starts for MAP and Constrained MAP
description: A neural network predicts dual messages that give a valid upper bound for MAP inference in one forward pass, and a warm start for join-graph linear programming (JGLP).
img: assets/img/projects/neural-dual-bounds/convergence.png
img_alt: Dual bound against JGLP iterations on three graphical models. Starting from the neural bound is below starting from zero, and both approach the same optimum
importance: 3
featured: 3
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [inference-bounds, mpe, constrained-mpe]
publications: [vyas2026neural]
search_terms: [NDB, JGLP, join graph linear programming, dual bounds, certificate, MAP inference, constrained MAP, warm start, graphical models]
links:
  - { kind: demo, url: "/projects/neural-dual-bounds/#ndb-example" }
relations:
  - { kind: related, id: ss-cmpe, note: neural solver for the same constrained task }
---

<link rel="stylesheet" href="{{ '/assets/css/neural-dual-bounds.css' | relative_url | bust_file_cache }}">

<div class="ndb-page" markdown="0">
  <div class="ndb-subbar">
    <a class="ndb-subbar-home" href="{{ '/projects/' | relative_url }}">
      <i class="fa-solid fa-arrow-left fa-xs" aria-hidden="true"></i>
      <span>All Projects</span>
    </a>
    <nav class="ndb-subbar-nav" aria-label="On this page">
      <a href="#ndb-idea">Idea</a>
      <a href="#ndb-example">Example</a>
      <a href="#ndb-validity">Validity</a>
      <a href="#ndb-map">Results</a>
      <a href="#ndb-cmpe">Constrained MAP</a>
      <a href="#ndb-limits">Limits</a>
      <a href="#ndb-cite">Cite</a>
    </nav>
    <a class="ndb-btn ndb-btn-primary ndb-btn-sm ndb-subbar-cta" href="{{ '/assets/pdf/vyas2026neural.pdf' | relative_url }}">Paper (PDF)</a>
  </div>

  <section class="ndb-hero" aria-labelledby="ndb-h-title">
    <div class="ndb-hero-grid">
      <div>
        <p class="ndb-venue">
          <b>NeurIPS 2026</b>
          <span class="ndb-badge ndb-badge-award"><i class="fa-solid fa-star" aria-hidden="true"></i> Spotlight</span>
          <span class="ndb-count">292 of 30,709 submissions (0.95%)</span>
        </p>
        <h1 class="ndb-title" id="ndb-h-title">
          <span class="ndb-t1">Neural Dual Bounds<span class="ndb-sr">:</span></span>
          <span class="ndb-t2">Valid-by-Construction JGLP Warm-Starts for MAP and Constrained MAP</span>
        </h1>
        <ul class="ndb-authors" aria-label="Authors">
          <li><a href="https://akshay25vyas.github.io/">Akshay Vyas</a><sup>1</sup></li>
          <li><a href="https://shivvrat.github.io/">Shivvrat Arya</a><sup>2</sup></li>
          <li>Brij Malhotra<sup>1</sup></li>
          <li>Tahrima Rahman<sup>1</sup></li>
          <li><a href="https://personal.utdallas.edu/~vibhav.gogate/">Vibhav Gogate</a><sup>1</sup></li>
          <li><a href="https://personal.utdallas.edu/~nicholas.ruozzi/">Nicholas Ruozzi</a><sup>1</sup></li>
        </ul>
        <p class="ndb-affil">
          <sup>1</sup>The University of Texas at Dallas &nbsp;&middot;&nbsp; <sup>2</sup>New Jersey Institute of Technology (ARIA Research Lab)
        </p>
        <p class="ndb-lede">
          A neural network that predicts upper bounds for MAP inference, built so that every output is a valid bound. One forward pass gives a
          certificate that holds whatever the weights are, and it gives the classical JGLP solver a head start.
        </p>
        <div class="ndb-actions">
          <a class="ndb-btn ndb-btn-primary" href="{{ '/assets/pdf/vyas2026neural.pdf' | relative_url }}">
            <i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Paper (PDF)
          </a>
          <a
            class="ndb-btn"
            href="https://recorder-v3.slideslive.com/?share=115623&amp;s=d3f4f6d9-5b10-481e-86d6-8b44aef29d86"
            title="Video presentation recorded for NeurIPS 2026, on SlidesLive"
          >
            <i class="fa-solid fa-play" aria-hidden="true"></i> Video
          </a>
          <a class="ndb-btn" href="https://openreview.net/forum?id=fdwZvjybdN">
            <i class="fa-solid fa-comments" aria-hidden="true"></i> OpenReview
          </a>
          <a class="ndb-btn" href="https://neurips.cc/virtual/2026/poster/150753">
            <i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> NeurIPS page
          </a>
          <a class="ndb-btn" href="#ndb-cite">
            <i class="fa-solid fa-quote-right" aria-hidden="true"></i> Cite
          </a>
        </div>
        <p class="ndb-session">
          <b>Poster session:</b> Thursday, December 10, 2026, 10:00 AM to 1:00 PM Eastern, Hall C1, at the NeurIPS 2026 site in Atlanta.
        </p>
      </div>

      <figure class="ndb-proof" aria-labelledby="ndb-proof-h">
        <figcaption>
          <p class="ndb-proof-claim" id="ndb-proof-h">\(D(\theta, Am) \,\ge\, \mathrm{MAP}^*\)<span class="ndb-q">for every output \(m\)</span></p>
          <p class="ndb-proof-text">
            The paper&rsquo;s three-cluster example has a true optimum of 17. The bars count the bounds that random message vectors \(m\) produce.
            None can land left of the line. Illustrative: the messages are random integers drawn in your browser, not network outputs.
          </p>
        </figcaption>
        <div id="ndb-proof-plot"></div>
        <dl class="ndb-proof-read">
          <div>
            <dt>Bounds drawn</dt>
            <dd id="ndb-pf-n">300</dd>
          </div>
          <div>
            <dt>Below the optimum</dt>
            <dd id="ndb-pf-bad">0</dd>
          </div>
          <div>
            <dt>Exactly at the optimum</dt>
            <dd id="ndb-pf-exact">14</dd>
          </div>
        </dl>
        <div class="ndb-proof-ctl">
          <button type="button" class="ndb-btn ndb-btn-sm" id="ndb-pf-one">Draw one</button>
          <button type="button" class="ndb-btn ndb-btn-sm" id="ndb-pf-many">Draw 500 more</button>
          <a class="ndb-more" href="#ndb-example">Work the example</a>
        </div>
      </figure>
    </div>

    <dl class="ndb-short">
      <div>
        <dt>Valid by architecture</dt>
        <dd>
          The network outputs antisymmetric edge messages on a join graph, so every output is an upper bound on the MAP value: trained, untrained or
          adversarial. We checked 7,990 such bounds against an exact LP solver and none fell below the optimum.
        </dd>
      </div>
      <div>
        <dt>Trained without labels</dt>
        <dd>
          For MAP inference the loss is the bound itself, through a smooth surrogate that is also a valid bound. Training needs no LP solver, no
          converged JGLP messages and no calibration set.
        </dd>
      </div>
      <div>
        <dt>Useful where search spends its time</dt>
        <dd>
          As a warm start it tightens JGLP&rsquo;s first iterations on 9 of 15 benchmark models. With test-time adaptation it gives the tightest bounds
          for constrained MAP on the grid and segmentation families.
        </dd>
      </div>
    </dl>

  </section>

  <section class="ndb-sec" id="ndb-problem" aria-labelledby="ndb-h-problem">
    <h2 id="ndb-h-problem">A bound is only useful if it is never wrong</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          Many uses of probabilistic graphical models ask closely related questions again and again on one fixed graph. Branch-and-bound search
          expands one node per query, robustness certification verifies one input per query, constrained planning evaluates one constraint per query,
          and bound-based learning computes a new bound at every gradient step. Each query needs an upper bound on the MAP value, the score of the
          most probable assignment.
        </p>
        <p>
          Classical dual methods such as JGLP always return a valid bound, but they often need hundreds of coordinate-descent iterations per query to
          make it tight. A neural network answers in a fraction of a millisecond, but a learned bound is usually valid only statistically. That is not
          enough. If a predicted bound falls below the true optimum on even a small fraction of queries, branch-and-bound can prune the optimal
          solution and a robustness certificate stops being a certificate. Conformal calibration adds a safety margin estimated on held-out data and
          still permits violations at its target rate. Learned search heuristics and inference networks speed up a solver or approximate its answer,
          but they do not certify a bound for every query.
        </p>
        <p>Neural Dual Bounds removes the tradeoff by changing what the network predicts.</p>
      </div>
      <aside class="ndb-side" aria-label="Terms">
        <dl>
          <div>
            <dt>MAP.</dt>
            <dd>The most probable joint assignment of all variables. Its log-score is \(\mathrm{MAP}^*\).</dd>
          </div>
          <div>
            <dt>Upper bound.</dt>
            <dd>A number guaranteed to be at least \(\mathrm{MAP}^*\). The tighter it is, the more a search can discard.</dd>
          </div>
          <div>
            <dt>JGLP.</dt>
            <dd>Join-graph linear programming (Ihler et al., 2012), which tightens a mini-bucket bound by shifting cost between clusters, one edge at a time.</dd>
          </div>
        </dl>
        <p class="ndb-ref">In the paper: Section 1.</p>
      </aside>
    </div>
  </section>

  <section class="ndb-sec" id="ndb-idea" aria-labelledby="ndb-h-idea">
    <h2 id="ndb-h-idea">The network predicts messages, not bounds</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          A mini-bucket decomposition splits the model into small clusters \(C_\alpha\) that overlap on shared variables. Maximizing each cluster on
          its own and adding the results gives an upper bound, because a sum of maxima is at least the maximum of the sum. The bound is loose when
          neighboring clusters prefer different values of a variable they share.
        </p>
        <p>
          Cost shifting tightens it. A message \(\lambda_{\alpha\beta}\) on the separator between two clusters is added to one and subtracted from
          the other:
        </p>
        <!-- prettier-ignore -->
        <div class="ndb-eq">
          \[ \begin{gathered}\theta_{C_\alpha}(x_{C_\alpha}, \lambda) = \theta_{C_\alpha}(x_{C_\alpha}) + \sum_{\beta \in N(\alpha)} \lambda_{\alpha\beta}(x_{S_{\alpha\beta}}), \\[6pt] \lambda_{\alpha\beta}(x_S) + \lambda_{\beta\alpha}(x_S) = 0 \ \text{ on every edge, for every } x_S.\end{gathered} \]
        </div>
        <p>For any complete assignment the two contributions cancel, so the model is unchanged, but the per-cluster maxima move. The reparameterized bound is valid for every antisymmetric \(\lambda\):</p>
        <div class="ndb-eq">
          \[ D(\theta, \lambda) = \sum_{\alpha} \max_{x_{C_\alpha}} \theta_{C_\alpha}(x_{C_\alpha}, \lambda) \;\ge\; \mathrm{MAP}^*. \]
        </div>
        <p>
          Our network outputs one real number per edge and separator assignment, a vector \(m \in \mathbb{R}^{e_{\dim}}\). A fixed sparse matrix
          \(A\) with entries in \(\{-1, 0, +1\}\), determined by the join graph alone, writes each number into one cluster with a plus sign and into
          its neighbor with a minus sign, \(\theta' = \theta + Am\). The antisymmetry lives in \(A\), not in the weights, so training never has to
          enforce feasibility and nothing has to be checked afterwards. Trained, untrained and adversarial outputs all give valid bounds. Training
          only decides how tight they are.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">In the paper: Sections 2 and 3, Proposition 1, Figure 2 and the notation table in Appendix A.</p>
        <dl>
          <div>
            <dt>Join graph.</dt>
            <dd>Clusters of at most \(i+1\) variables (the \(i\)-bound), joined by an edge wherever two clusters share variables. The shared set is the separator.</dd>
          </div>
          <div>
            <dt>\(e_{\dim}\).</dt>
            <dd>The number of (edge, separator assignment) pairs, and the size of the network&rsquo;s output. In our benchmarks it is about half the number of cluster-table entries.</dd>
          </div>
        </dl>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-flow-title">
      <figcaption><span class="ndb-fig-title" id="ndb-flow-title">Only the first step is learned. The steps that make the output a bound are fixed.</span></figcaption>
      <div class="ndb-flow">
        <div class="ndb-flow-step">
          <div class="ndb-flow-kind">Input</div>
          <div class="ndb-flow-box"><b>Evidence, cluster tables</b><span>\(e\) and \(\theta\)</span></div>
        </div>
        <div class="ndb-flow-step learned">
          <div class="ndb-flow-kind">Learned</div>
          <div class="ndb-flow-box"><b>MLP \(f_\phi\)</b><span>outputs messages \(m\)</span></div>
        </div>
        <div class="ndb-flow-step">
          <div class="ndb-flow-kind">Fixed by the join graph</div>
          <div class="ndb-flow-box"><b>Antisymmetric scatter</b><span>\(\theta' = \theta + Am\)</span></div>
        </div>
        <div class="ndb-flow-step">
          <div class="ndb-flow-kind">Fixed, no parameters</div>
          <div class="ndb-flow-box"><b>Sum of cluster maxima</b><span>\(D = \sum_\alpha \max\,\theta'_{C_\alpha}\)</span></div>
        </div>
        <div class="ndb-flow-step out">
          <div class="ndb-flow-kind">Output</div>
          <div class="ndb-flow-box"><b>Upper bound</b><span>\(D \ge \mathrm{MAP}^*\) for any weights</span></div>
        </div>
      </div>
    </figure>

    <div class="ndb-cols">
      <div>
        <div class="ndb-prop">
          <h3>Proposition 1</h3>
          <p>
            For every temperature \(\tau > 0\) and every message vector, the smooth surrogate used for training is itself an upper bound:
          </p>
          <div class="ndb-eq">
            \[ \begin{gathered}D_\tau(\theta, \lambda) \;\ge\; D(\theta, \lambda) \;\ge\; \mathrm{MAP}^*, \\[4pt] 0 \;\le\; D_\tau - D \;\le\; \tau
            \sum_{\alpha} \log n_\alpha,\end{gathered} \]
          </div>
          <p>
            where \(D_\tau\) replaces each max by \(\tau \log \sum \exp(\cdot/\tau)\) and \(n_\alpha\) is the number of configurations of cluster
            \(\alpha\).
          </p>
          <p class="ndb-why">
            Why: fix any complete assignment. Each edge adds \(\lambda_{\alpha\beta}\) to one cluster and \(\lambda_{\beta\alpha}\) to the other at
            the same separator values, so the pair cancels and the total equals the original score. Replacing each cluster term by its maximum can only
            increase the sum. Neither step uses any property of the network.
          </p>
        </div>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">The surrogate gap is \(O(\tau)\), which is why annealing \(\tau\) during training is safe.</p>
      </aside>
    </div>

  </section>

  <section class="ndb-sec" id="ndb-example" aria-labelledby="ndb-h-example">
    <h2 id="ndb-h-example">Try to push the bound below the optimum</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          This is the worked example from the paper: four binary variables in three clusters, chained by the shared variables \(x_1\) and \(x_2\).
          The true optimum is 17. With no messages the bound is 19, because the clusters disagree about \(x_1\) and \(x_2\), and that disagreement is
          the gap of 2.
        </p>
        <p>
          Move the four messages or scramble them. Each one is taken from one cluster and given to its neighbor. The outlined entries belong to the
          optimal assignment and always add up to 17, so the three maxima can never add up to less.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">
          In the paper: Appendix A.2, Table 5. There, 2,000 message vectors drawn from a Gaussian with standard deviation 10 produced no violation and
          no bound below 17.
        </p>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-lab-title">
      <figcaption>
        <span class="ndb-fig-title" id="ndb-lab-title">Three clusters, two shared variables, four messages</span>
        <span class="ndb-fig-sub">
          Large numbers are the reparameterized tables \(\theta' = \theta + Am\). Small numbers are the original entries.
        </span>
      </figcaption>
      <div class="ndb-lab-grid" id="ndb-lab">
        <div class="ndb-cl">
          <div class="ndb-cl-h">Cluster \(C_1\)<span>\(x_0, x_1\)</span></div>
          <table>
            <thead>
              <tr>
                <td></td>
                <th scope="col">\(x_1=0\)</th>
                <th scope="col">\(x_1=1\)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">\(x_0=0\)</th>
                <td>
                  <div class="ndb-cell" data-c="0" data-i="0" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">2</span><span class="ndb-o">was 2</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell" data-c="0" data-i="0" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">5</span><span class="ndb-o">was 5</span>
                  </div>
                </td>
              </tr>
              <tr>
                <th scope="row">\(x_0=1\)</th>
                <td>
                  <div class="ndb-cell" data-c="0" data-i="1" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">1</span><span class="ndb-o">was 1</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell max opt" data-c="0" data-i="1" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">7</span><span class="ndb-o">was 7</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="ndb-cl-max"><span>cluster maximum</span><b id="ndb-cl-max-0">7</b></div>
        </div>

        <div class="ndb-edge">
          <div class="ndb-edge-in">
            <div class="ndb-edge-h">shared variable <b>\(x_1\)</b><br>\(C_1\) gives up, \(C_2\) gains</div>
            <div class="ndb-msg">
              <label for="ndb-m0">message at \(x_1=0\)</label>
              <input type="range" id="ndb-m0" data-m="0" min="-10" max="10" step="1" value="0">
              <output data-mo="0" for="ndb-m0">0</output>
            </div>
            <div class="ndb-msg">
              <label for="ndb-m1">message at \(x_1=1\)</label>
              <input type="range" id="ndb-m1" data-m="1" min="-10" max="10" step="1" value="0">
              <output data-mo="1" for="ndb-m1">0</output>
            </div>
          </div>
        </div>

        <div class="ndb-cl">
          <div class="ndb-cl-h">Cluster \(C_2\)<span>\(x_1, x_2\)</span></div>
          <table>
            <thead>
              <tr>
                <td></td>
                <th scope="col">\(x_2=0\)</th>
                <th scope="col">\(x_2=1\)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">\(x_1=0\)</th>
                <td>
                  <div class="ndb-cell max" data-c="1" data-i="0" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">8</span><span class="ndb-o">was 8</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell" data-c="1" data-i="0" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">1</span><span class="ndb-o">was 1</span>
                  </div>
                </td>
              </tr>
              <tr>
                <th scope="row">\(x_1=1\)</th>
                <td>
                  <div class="ndb-cell" data-c="1" data-i="1" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">4</span><span class="ndb-o">was 4</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell opt" data-c="1" data-i="1" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">6</span><span class="ndb-o">was 6</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="ndb-cl-max"><span>cluster maximum</span><b id="ndb-cl-max-1">8</b></div>
        </div>

        <div class="ndb-edge">
          <div class="ndb-edge-in">
            <div class="ndb-edge-h">shared variable <b>\(x_2\)</b><br>\(C_2\) gives up, \(C_3\) gains</div>
            <div class="ndb-msg">
              <label for="ndb-m2">message at \(x_2=0\)</label>
              <input type="range" id="ndb-m2" data-m="2" min="-10" max="10" step="1" value="0">
              <output data-mo="2" for="ndb-m2">0</output>
            </div>
            <div class="ndb-msg">
              <label for="ndb-m3">message at \(x_2=1\)</label>
              <input type="range" id="ndb-m3" data-m="3" min="-10" max="10" step="1" value="0">
              <output data-mo="3" for="ndb-m3">0</output>
            </div>
          </div>
        </div>

        <div class="ndb-cl">
          <div class="ndb-cl-h">Cluster \(C_3\)<span>\(x_2, x_3\)</span></div>
          <table>
            <thead>
              <tr>
                <td></td>
                <th scope="col">\(x_3=0\)</th>
                <th scope="col">\(x_3=1\)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">\(x_2=0\)</th>
                <td>
                  <div class="ndb-cell" data-c="2" data-i="0" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">3</span><span class="ndb-o">was 3</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell" data-c="2" data-i="0" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">0</span><span class="ndb-o">was 0</span>
                  </div>
                </td>
              </tr>
              <tr>
                <th scope="row">\(x_2=1\)</th>
                <td>
                  <div class="ndb-cell" data-c="2" data-i="1" data-j="0">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">2</span><span class="ndb-o">was 2</span>
                  </div>
                </td>
                <td>
                  <div class="ndb-cell max opt" data-c="2" data-i="1" data-j="1">
                    <span class="ndb-d" aria-hidden="true"></span><span class="ndb-v">4</span><span class="ndb-o">was 4</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="ndb-cl-max"><span>cluster maximum</span><b id="ndb-cl-max-2">4</b></div>
        </div>
      </div>

      <p class="ndb-lab-key">
        <span><i class="ndb-k-max"></i>largest entry in its cluster</span>
        <span><i class="ndb-k-opt"></i>entry of the optimal assignment (1, 1, 1, 1)</span>
      </p>

      <dl class="ndb-verdict" aria-live="polite">
        <div>
          <dt>The bound: three cluster maxima added</dt>
          <dd><span id="ndb-v-sum">7 + 8 + 4 = 19</span><span class="ndb-state" id="ndb-v-state">gap of 2</span></dd>
        </div>
        <div>
          <dt>The optimal assignment&rsquo;s three entries</dt>
          <dd><span id="ndb-v-opt">7 + 6 + 4 = 17</span><small>always 17</small></dd>
        </div>
        <div>
          <dt>Complete assignments that keep their score</dt>
          <dd id="ndb-v-inv">16 of 16</dd>
        </div>
      </dl>

      <div class="ndb-lab-ctl">
        <button type="button" class="ndb-btn ndb-btn-sm" id="ndb-lab-scramble">Scramble the messages</button>
        <button type="button" class="ndb-btn ndb-btn-sm" id="ndb-lab-zero">Remove the messages</button>
        <button type="button" class="ndb-btn ndb-btn-sm" id="ndb-lab-paper">Use the paper&rsquo;s messages</button>
      </div>
      <p class="ndb-fig-note">
        With the paper&rsquo;s messages, \(m = (-3, -2, -2, -3)\), every cluster maximum moves and the bound becomes exact: \(9 + 7 + 1 = 17\).
      </p>
    </figure>

  </section>

  <section class="ndb-sec" id="ndb-validity" aria-labelledby="ndb-h-validity">
    <h2 id="ndb-h-validity">Tested against an exact solver, with inputs built to fail</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          The guarantee is a theorem, so a single counterexample would falsify it. We tested it where an exact reference exists. For each of 1,598
          benchmark queries we computed the optimum of the join-graph dual with an independent LP solver, then bounded the query with six different
          message sources: no messages, the trained network, an untrained network, the trained messages negated and scaled by five, Gaussian noise at
          ten times the trained scale, and values of \(\pm 10^4\). The last three are deliberate attempts to produce an invalid bound.
        </p>
        <p>
          All 7,990 bounds produced from a network or from noise sit strictly above the optimum. The adversarial sources are valid by a wide margin
          precisely because they are loose: they cannot break the bound, only waste it. The only margins that are not positive are 53 cases with no
          messages at all, on the three models where the mini-bucket bound coincides with the LP optimum, and they are at floating-point level.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">
          In the paper: Appendix B.22, Table 29. The same run checks the reparameterization directly: over 153,408 random complete assignments, no total
          score moved by more than \(2.5 \times 10^{-10}\).
        </p>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-val-title">
      <figcaption>
        <span class="ndb-fig-title" id="ndb-val-title">9,588 bounds, six message sources, none below the LP optimum beyond rounding</span>
        <span class="ndb-fig-sub">Margin is the bound minus the exact optimum of the relaxation, \(D - D^{\mathrm{LP}}\). It must not be negative.</span>
      </figcaption>
      <div class="ndb-table-wrap">
        <table class="ndb-data ndb-wrap-first">
          <thead>
            <tr>
              <th scope="col">Message source</th>
              <th scope="col">Smallest margin</th>
              <th scope="col">Median margin</th>
              <th scope="col">Smallest relative margin</th>
              <th scope="col">Bounds</th>
              <th scope="col">Largest change in a total score</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>No messages (the mini-bucket bound)</td>
              <td>&minus;6.07&times;10<sup>&minus;8</sup></td>
              <td>1.86</td>
              <td>&minus;1.22&times;10<sup>&minus;10</sup></td>
              <td>1,598</td>
              <td>0</td>
            </tr>
            <tr>
              <td>Trained network</td>
              <td>0.0831</td>
              <td>1.47</td>
              <td>1.25&times;10<sup>&minus;4</sup></td>
              <td>1,598</td>
              <td>9.09&times;10<sup>&minus;13</sup></td>
            </tr>
            <tr>
              <td>Untrained network, random initialization</td>
              <td>62.5</td>
              <td>154</td>
              <td>0.0401</td>
              <td>1,598</td>
              <td>9.09&times;10<sup>&minus;13</sup></td>
            </tr>
            <tr>
              <td>Trained messages multiplied by &minus;5</td>
              <td>10.1</td>
              <td>42.0</td>
              <td>0.0129</td>
              <td>1,598</td>
              <td>1.36&times;10<sup>&minus;12</sup></td>
            </tr>
            <tr>
              <td>Gaussian noise at 10&times; the trained scale</td>
              <td>34.7</td>
              <td>210</td>
              <td>0.0616</td>
              <td>1,598</td>
              <td>9.09&times;10<sup>&minus;12</sup></td>
            </tr>
            <tr>
              <td>Extreme values, &plusmn;10<sup>4</sup></td>
              <td>1.44&times;10<sup>6</sup></td>
              <td>5.98&times;10<sup>6</sup></td>
              <td>1,460</td>
              <td>1,598</td>
              <td>2.46&times;10<sup>&minus;10</sup></td>
            </tr>
            <tr class="ndb-grp">
              <td>All sources</td>
              <td>&minus;6.07&times;10<sup>&minus;8</sup></td>
              <td>104</td>
              <td>&minus;1.22&times;10<sup>&minus;10</sup></td>
              <td>9,588</td>
              <td>2.46&times;10<sup>&minus;10</sup></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="ndb-fig-src">Source: Table 29. Queries are the 1,598 (model, evidence seed) pairs of the 100-seed MAP evaluation.</p>
    </figure>

  </section>

  <section class="ndb-sec" id="ndb-training" aria-labelledby="ndb-h-training">
    <h2 id="ndb-h-training">Trained on the bound itself, with no labels and no solver in the loop</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          Because every output is feasible, the bound can be the loss. We replace the hard max with the log-sum-exp surrogate \(D_\tau\), which is
          differentiable and, by Proposition 1, still an upper bound, and minimize it directly over sampled evidence configurations. There are no
          optimal messages to generate, no LP solves and no JGLP runs during training, and a single backward pass through the smooth dual gives the
          gradient.
        </p>
        <p>
          Two design choices made a large difference. Predicting edge messages instead of cluster tables keeps the output in the
          valid subspace: in the paper&rsquo;s comparison of the two, the network&rsquo;s bound beat the mini-bucket bound on 94% of test instances
          with edge messages, and on none with direct cluster-table prediction. Training on the bound also beat regressing onto JGLP&rsquo;s messages,
          94% against 72% on BN_12 with the least evidence (10&ndash;30%).
        </p>
        <p>
          For constrained MAP we report two training routes. One supervises the network with LP-optimal messages for each Lagrangian. The other uses
          the same smooth dual with no LP in the loop, and it gave similar bound quality in a six-model pilot (Appendices B.20 and B.28).
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">In the paper: Section 3 and Section 4.1. Training cost and the architecture and training-set sweeps are in Appendix B.27.</p>
      </aside>
    </div>

    <dl class="ndb-facts">
      <div>
        <dt>Model</dt>
        <dd>Three-layer MLP with LayerNorm and GELU, 512, 512 and 256 hidden units, one per join graph</dd>
      </div>
      <div>
        <dt>Input and output</dt>
        <dd>Evidence encoding in, \(e_{\dim}\) edge messages out</dd>
      </div>
      <div>
        <dt>Optimization</dt>
        <dd>AdamW with cosine annealing, 500 gradient steps at batch size 16, \(\tau\) annealed from 0.01 to 0.001</dd>
      </div>
      <div>
        <dt>Training data</dt>
        <dd>Evidence configurations with 10 to 90% of variables observed, sampled fresh, with no inference labels</dd>
      </div>
      <div>
        <dt>Training time</dt>
        <dd>About 2.5 to 6.5 minutes per graph on the three models timed</dd>
      </div>
      <div>
        <dt>Query time</dt>
        <dd>0.23 to 0.39 ms per forward pass on a CPU (up to 0.70 ms across the models in Table 16), against 1.6 to 131 ms for one JGLP iteration</dd>
      </div>
    </dl>

  </section>

  <section class="ndb-sec" id="ndb-map" aria-labelledby="ndb-h-map">
    <h2 id="ndb-h-map">For MAP, the warm start buys the first iterations</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          We evaluate on 15 models from the UAI 2022 inference competition, covering Bayesian networks, image segmentation and grid Markov random
          fields, all at \(i\)-bound 4. The reference is \(D^{\mathrm{LP}}\), the exact optimum of the join-graph dual solved as a linear program,
          because JGLP&rsquo;s coordinate descent can stop short of it. Every gap below is measured to that optimum.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">In the paper: Section 4.1, Figure 1 and Table 1. The LP formulation is in Appendix B.1.</p>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-conv-title">
      <figcaption>
        <span class="ndb-fig-title" id="ndb-conv-title">Started from the network&rsquo;s bound, JGLP is ahead from the first iteration</span>
        <span class="ndb-fig-sub">
          The bound \(D(\theta, m)\) on one instance from each family over 200 JGLP iterations. Lower is tighter. Figure 1 of the paper, redrawn from
          its curves.
        </span>
      </figcaption>
      <div class="ndb-fig-tools">
        <ul class="ndb-legend">
          <li><span class="ndb-key-line ctx"></span>JGLP from zero initialization</li>
          <li><span class="ndb-key-line"></span>JGLP from the neural warm start</li>
          <li><span class="ndb-key-dot"></span>the forward pass alone, before any iteration</li>
        </ul>
      </div>
      <div class="ndb-multi">
        <div>
          <p class="ndb-panel-h">BN_12<span>Bayesian network</span></p>
          <div class="ndb-plot" data-chart="conv" data-i="0"></div>
        </div>
        <div>
          <p class="ndb-panel-h">grid20&times;20.f10<span>Grid MRF</span></p>
          <div class="ndb-plot" data-chart="conv" data-i="1"></div>
        </div>
        <div>
          <p class="ndb-panel-h">Seg_14<span>Image segmentation</span></p>
          <div class="ndb-plot" data-chart="conv" data-i="2"></div>
        </div>
      </div>
      <details class="ndb-tableview">
        <summary>View as table</summary>
        <div class="ndb-table-wrap">
          <table class="ndb-data">
            <thead>
              <tr>
                <th scope="col">Iteration</th>
                <th scope="col">BN_12, zero init</th>
                <th scope="col">BN_12, warm start</th>
                <th scope="col">grid20&times;20.f10, zero init</th>
                <th scope="col">grid20&times;20.f10, warm start</th>
                <th scope="col">Seg_14, zero init</th>
                <th scope="col">Seg_14, warm start</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>0</td><td>&minus;31.16</td><td>&minus;31.59</td><td>2,809.6</td><td>2,780.5</td><td>&minus;140.48</td><td>&minus;142.05</td></tr>
              <tr><td>1</td><td>&minus;31.19</td><td>&minus;31.73</td><td>2,799.1</td><td>2,775.4</td><td>&minus;140.57</td><td>&minus;142.14</td></tr>
              <tr><td>5</td><td>&minus;31.34</td><td>&minus;31.87</td><td>2,782.1</td><td>2,771.5</td><td>&minus;141.30</td><td>&minus;142.17</td></tr>
              <tr><td>10</td><td>&minus;31.50</td><td>&minus;31.92</td><td>2,777.3</td><td>2,770.2</td><td>&minus;141.76</td><td>&minus;142.17</td></tr>
              <tr><td>20</td><td>&minus;31.70</td><td>&minus;31.97</td><td>2,773.6</td><td>2,769.0</td><td>&minus;142.11</td><td>&minus;142.17</td></tr>
              <tr><td>50</td><td>&minus;31.91</td><td>&minus;32.01</td><td>2,770.1</td><td>2,767.5</td><td>&minus;142.18</td><td>&minus;142.18</td></tr>
              <tr><td>100</td><td>&minus;31.98</td><td>&minus;32.03</td><td>2,767.8</td><td>2,766.4</td><td>&minus;142.18</td><td>&minus;142.18</td></tr>
              <tr><td>200</td><td>&minus;32.02</td><td>&minus;32.04</td><td>2,766.0</td><td>2,765.5</td><td>&minus;142.18</td><td>&minus;142.18</td></tr>
            </tbody>
            <caption>Bound value at selected JGLP iterations. The warm start&rsquo;s value at iteration 0 is the forward pass alone.</caption>
          </table>
        </div>
      </details>
      <p class="ndb-fig-src">Values are read from the vector curves of Figure 1 in the camera-ready paper.</p>
    </figure>

    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          One instance is an illustration. For the evidence, both starts were run on the same 100 evidence seeds per model, and the comparison is
          paired: for each seed we take the ratio of the two dual gaps, then report its median with a bootstrap interval and a Wilcoxon signed-rank
          test, Holm-corrected across models.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">
          In the paper: Appendix B.24, Tables 31 and 32. Segmentation_14&rsquo;s median settles at 6.3&times; when the seed count is raised to 1,000
          (Appendix B.17).
        </p>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-forest-title">
      <figcaption>
        <span class="ndb-fig-title" id="ndb-forest-title">At iteration 10 the warm start is significantly tighter on 9 of 15 models</span>
        <span class="ndb-fig-sub">
          Median over seeds of the per-seed ratio of dual gaps, zero init over warm start, with 95% bootstrap intervals. 15 models, 100 seeds each (99 for Seg_18 and Seg_19).
        </span>
      </figcaption>
      <div class="ndb-fig-tools">
        <div class="ndb-seg" data-seg="forest" role="group" aria-label="Checkpoint">
          <button
            type="button"
            aria-pressed="false"
            data-v="0"
            data-title="The forward pass alone beats the mini-bucket start on 7 of 15 models and loses on 5"
            data-note="Before any JGLP iteration, the comparison is the network's bound against the moment-matched mini-bucket start. A prediction is always valid but not always the better start, which is why a solver can take the lower of the two."
          >
            Forward pass only
          </button>
          <button
            type="button"
            aria-pressed="true"
            data-v="1"
            data-title="At iteration 10 the warm start is significantly tighter on 9 of 15 models"
            data-note="The largest effects are on the segmentation models, up to 8.6× on Seg_14. Zero initialization is significantly tighter on one model, grid10×10.f10."
          >
            Iteration 10
          </button>
          <button
            type="button"
            aria-pressed="false"
            data-v="2"
            data-title="By iteration 50 zero initialization has caught up, and it is ahead on 9 of 15 models"
            data-note="A tighter start does not imply a faster path to high precision. The ratios are large because the gaps are by now tiny: on Seg_14 both mean gaps are near 0.001. The warm start is still significantly ahead on 5 models, by about 180× on Seg_16. The benefit is confined to the early iterations."
          >
            Iteration 50
          </button>
        </div>
        <ul class="ndb-legend">
          <li><span class="ndb-key-dot"></span>warm start significantly tighter</li>
          <li><span class="ndb-key-dot ctx"></span>zero init significantly tighter</li>
          <li><span class="ndb-key-ring"></span>not significant, or median zero</li>
        </ul>
      </div>
      <div class="ndb-plot" data-chart="forest"></div>
      <p class="ndb-fig-note" id="ndb-forest-note">
        The largest effects are on the segmentation models, up to 8.6&times; on Seg_14. Zero initialization is significantly tighter on one model,
        grid10&times;10.f10.
      </p>
      <details class="ndb-tableview">
        <summary>View as table, all five checkpoints</summary>
        <div class="ndb-table-wrap">
          <table class="ndb-data">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">Iteration 0: median, 95% interval</th>
                <th scope="col">Seeds won or tied</th>
                <th scope="col">Iteration 10: median, 95% interval</th>
                <th scope="col">Seeds won or tied</th>
                <th scope="col">Iteration 50: median, 95% interval</th>
                <th scope="col">Seeds won or tied</th>
                <th scope="col">Iteration 100: median, 95% interval</th>
                <th scope="col">Seeds won or tied</th>
                <th scope="col">Iteration 500: median, 95% interval</th>
                <th scope="col">Seeds won or tied</th>
              </tr>
            </thead>
            <tbody>
              <tr class="ndb-grp"><td colspan="11">Bayesian networks</td></tr>
              <tr><td>BN_9</td><td class="ndb-yes">&minus;0.081* [&minus;0.124, &minus;0.052]</td><td>28%</td><td>+0.070 [&minus;0.014, +0.100]</td><td>59%</td><td class="ndb-yes">&minus;0.914* [&minus;1.354, &minus;0.540]</td><td>13%</td><td class="ndb-yes">&minus;0.002* [&minus;0.006, &minus;0.001]</td><td>79%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>100%</td></tr>
              <tr><td>BN_12</td><td class="ndb-yes">+0.105* [+0.094, +0.112]</td><td>97%</td><td class="ndb-yes">+0.230* [+0.212, +0.258]</td><td>100%</td><td class="ndb-yes">+0.206* [+0.180, +0.240]</td><td>91%</td><td class="ndb-yes">+0.152* [+0.122, +0.193]</td><td>93%</td><td>&minus;0.000 [&minus;0.000, &minus;0.000]</td><td>96%</td></tr>
              <tr><td>BN_13</td><td class="ndb-yes">+0.103* [+0.077, +0.112]</td><td>89%</td><td class="ndb-yes">+0.244* [+0.231, +0.273]</td><td>100%</td><td class="ndb-yes">+0.129* [+0.099, +0.186]</td><td>90%</td><td class="ndb-yes">+0.062* [+0.035, +0.093]</td><td>72%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>84%</td></tr>
              <tr><td>BN_14</td><td class="ndb-yes">&minus;0.039* [&minus;0.082, &minus;0.026]</td><td>31%</td><td class="ndb-yes">+0.200* [+0.157, +0.232]</td><td>96%</td><td class="ndb-yes">+0.104* [+0.080, +0.151]</td><td>78%</td><td>&minus;0.000 [&minus;0.020, +0.040]</td><td>54%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>96%</td></tr>
              <tr class="ndb-grp"><td colspan="11">Image segmentation</td></tr>
              <tr><td>Seg_12</td><td>+0.003 [&minus;0.015, +0.025]</td><td>53%</td><td class="ndb-yes">+0.180* [+0.094, +0.206]</td><td>86%</td><td class="ndb-yes">&minus;0.216* [&minus;1.164, &minus;0.038]</td><td>18%</td><td class="ndb-yes">&minus;0.099* [&minus;0.154, &minus;0.056]</td><td>26%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>99%</td></tr>
              <tr><td>Seg_14</td><td class="ndb-yes">+0.278* [+0.202, +0.322]</td><td>96%</td><td class="ndb-yes">+0.932* [+0.754, +1.094]</td><td>97%</td><td class="ndb-yes">&minus;3.497* [&minus;3.878, &minus;3.111]</td><td>6%</td><td class="ndb-yes">&minus;1.888* [&minus;2.190, &minus;1.434]</td><td>0%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>100%</td></tr>
              <tr><td>Seg_16</td><td class="ndb-yes">+0.445* [+0.410, +0.495]</td><td>100%</td><td class="ndb-yes">+0.783* [+0.696, +0.903]</td><td>100%</td><td class="ndb-yes">+2.251* [+1.690, +2.561]</td><td>86%</td><td>&minus;0.765 [&minus;1.335, &minus;0.101]</td><td>39%</td><td class="ndb-yes">&minus;0.000* [&minus;0.001, &minus;0.000]</td><td>100%</td></tr>
              <tr><td>Seg_18</td><td>+0.024 [&minus;0.007, +0.081]</td><td>59%</td><td class="ndb-yes">+0.180* [+0.148, +0.199]</td><td>85%</td><td class="ndb-yes">&minus;0.280* [&minus;1.106, &minus;0.029]</td><td>33%</td><td class="ndb-yes">&minus;0.177* [&minus;0.536, &minus;0.053]</td><td>5%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>100%</td></tr>
              <tr><td>Seg_19</td><td class="ndb-yes">&minus;0.279* [&minus;0.387, &minus;0.200]</td><td>12%</td><td>+0.027 [&minus;0.068, +0.108]</td><td>55%</td><td class="ndb-yes">&minus;2.489* [&minus;3.009, &minus;2.113]</td><td>20%</td><td class="ndb-yes">&minus;1.292* [&minus;1.733, &minus;0.923]</td><td>7%</td><td class="ndb-yes">&minus;0.000* [&minus;0.000, &minus;0.000]</td><td>98%</td></tr>
              <tr class="ndb-grp"><td colspan="11">Grid Markov random fields</td></tr>
              <tr><td>Grids_26</td><td class="ndb-yes">+0.008* [+0.001, +0.024]</td><td>62%</td><td>+0.000 [&minus;0.001, +0.002]</td><td>54%</td><td class="ndb-yes">&minus;1.121* [&minus;2.928, &minus;0.022]</td><td>25%</td><td class="ndb-yes">&minus;1.902* [&minus;2.264, &minus;1.362]</td><td>12%</td><td class="ndb-yes">&minus;0.028* [&minus;0.054, &minus;0.015]</td><td>97%</td></tr>
              <tr><td>Grids_28</td><td class="ndb-yes">+0.007* [+0.003, +0.021]</td><td>62%</td><td>&minus;0.000 [&minus;0.002, +0.000]</td><td>43%</td><td class="ndb-yes">&minus;1.501* [&minus;3.758, &minus;0.016]</td><td>24%</td><td class="ndb-yes">&minus;2.484* [&minus;2.933, &minus;2.243]</td><td>7%</td><td class="ndb-yes">&minus;0.025* [&minus;0.044, &minus;0.013]</td><td>97%</td></tr>
              <tr><td>Grids_29</td><td>&minus;0.007 [&minus;0.012, +0.001]</td><td>42%</td><td class="ndb-yes">+0.010* [+0.005, +0.013]</td><td>76%</td><td class="ndb-yes">&minus;0.095* [&minus;2.110, &minus;0.000]</td><td>39%</td><td class="ndb-yes">&minus;1.496* [&minus;2.142, &minus;1.132]</td><td>12%</td><td class="ndb-yes">&minus;0.009* [&minus;0.017, &minus;0.004]</td><td>96%</td></tr>
              <tr><td>grid10&times;10.f5</td><td class="ndb-yes">&minus;0.039* [&minus;0.047, &minus;0.024]</td><td>19%</td><td>+0.003 [+0.002, +0.005]</td><td>67%</td><td class="ndb-yes">&minus;3.835* [&minus;4.370, &minus;3.235]</td><td>16%</td><td class="ndb-yes">&minus;1.084* [&minus;1.900, &minus;0.151]</td><td>56%</td><td class="ndb-yes">+0.000* [&minus;0.000, +0.000]</td><td>100%</td></tr>
              <tr><td>grid10&times;10.f10</td><td class="ndb-yes">&minus;0.262* [&minus;7.948, &minus;0.090]</td><td>0%</td><td class="ndb-yes">&minus;0.060* [&minus;5.370, &minus;0.016]</td><td>31%</td><td class="ndb-yes">+0.000* [&minus;0.007, +0.000]</td><td>56%</td><td class="ndb-yes">&minus;0.104* [&minus;2.374, +0.000]</td><td>51%</td><td class="ndb-yes">+0.000* [+0.000, +0.000]</td><td>99%</td></tr>
              <tr><td>grid20&times;20.f5 (same file as Grids_29)</td><td>&minus;0.007 [&minus;0.013, +0.000]</td><td>42%</td><td class="ndb-yes">+0.010* [+0.005, +0.013]</td><td>77%</td><td class="ndb-yes">&minus;0.119* [&minus;1.850, &minus;0.000]</td><td>38%</td><td class="ndb-yes">&minus;1.816* [&minus;2.221, &minus;1.187]</td><td>12%</td><td class="ndb-yes">&minus;0.010* [&minus;0.017, &minus;0.004]</td><td>96%</td></tr>
              <tr><td>grid20&times;20.f10</td><td class="ndb-yes">+0.227* [+0.218, +0.239]</td><td>100%</td><td class="ndb-yes">+0.064* [+0.060, +0.067]</td><td>100%</td><td class="ndb-yes">+0.023* [+0.016, +0.030]</td><td>79%</td><td class="ndb-yes">+0.013* [+0.004, +0.022]</td><td>67%</td><td>+0.003 [&minus;0.008, +0.013]</td><td>54%</td></tr>
            </tbody>
            <caption>
              Median over seeds of log&#8321;&#8320;(zero-init gap &divide; warm-start gap). Positive favours the warm start and one unit is one order of
              magnitude. An asterisk marks significance at 0.05 after Holm correction. At iterations 100 and 500 both starts are at or near the LP
              solver&rsquo;s working accuracy on several models, so the paper cautions against reading those differences as a result in either direction.
            </caption>
          </table>
        </div>
      </details>
      <p class="ndb-fig-src">
        Source: Tables 31 and 32. Significance is a two-sided Wilcoxon signed-rank test at 0.05 after Holm correction. A seed is won or tied when the
        warm start&rsquo;s gap is no larger than zero init&rsquo;s. The suite has 16 rows for 15 distinct models, because one UAI file ships under two
        names; the duplicate row is in the table but not in the chart. The numbers in this chart and table use the corrected evaluation pipeline of Appendix B.24.
      </p>
    </figure>

    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          The gain is concentrated early. Both runs descend the same convex objective, so the warm start changes the shape of the first few tens of
          iterations rather than the converged bound, and by iteration 500 the median paired gap ratio is within 7% on every model. Those early iterations are what a
          branch-and-bound node expansion spends, and a forward pass costs a fraction of one JGLP iteration, so the prediction is recovered whenever it
          saves one.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">
          Both starts are valid bounds, so a solver can also begin from whichever is lower. That gated start is never worse at iteration 0 and chose
          the network on 56% of instances (Appendix B.26).
        </p>
      </aside>
    </div>

  </section>

  <section class="ndb-sec" id="ndb-cmpe" aria-labelledby="ndb-h-cmpe">
    <h2 id="ndb-h-cmpe">For constrained MAP, adaptation wins where the problem keeps moving</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          Constrained MAP asks for the most probable assignment subject to budgets defined by other models on the same graph, which covers safety,
          fairness, adversarial and resource-constrained reasoning. Its Lagrangian relaxation is a sequence of MAP bounds: projected gradient descent on
          the multipliers \(\mu \ge 0\), with one inner bound per step.
        </p>
        <div class="ndb-eq">
          \[ L(\mu) = \max_x \Big[ \sum_{\alpha} \theta_\alpha(x_\alpha) - \sum_{k=1}^{K} \mu_k \Big( \sum_{\alpha} \theta^k_\alpha(x_\alpha) -
          q_k \Big) \Big]. \]
        </div>
        <p>
          A hundred multiplier steps means a hundred closely related queries on one graph, and with several constraints the multiplier is a vector,
          which earlier bounding methods for this task do not handle directly. We condition the network on \(\mu\) and compare four ways to start each
          inner solve.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">In the paper: Section 4.2, Tables 2 and 3, and the algorithm listings in Appendix B.</p>
        <dl>
          <div>
            <dt>JGLP.</dt>
            <dd>Start every step from zero.</dd>
          </div>
          <div>
            <dt>NN.</dt>
            <dd>Start from a frozen network&rsquo;s prediction.</dd>
          </div>
          <div>
            <dt>JGLP+WS.</dt>
            <dd>Start from the previous step&rsquo;s converged messages. No learning.</dd>
          </div>
          <div>
            <dt>NN+TTA.</dt>
            <dd>Start from a network that is fine-tuned after every step on a replay buffer of up to 20 earlier steps, with the same self-supervised loss.</dd>
          </div>
        </dl>
        <p>
          Each constraint model adds Gaussian noise (\(\sigma = 0.5\)) to the original log-potentials, and its budget is the 80th percentile of its
          score on the test sample.
        </p>
      </aside>
    </div>

    <figure class="ndb-fig" aria-labelledby="ndb-cmpe-title">
      <figcaption>
        <span class="ndb-fig-title" id="ndb-cmpe-title">With two constraints, the adapted network is the tightest start on every grid and segmentation model</span>
        <span class="ndb-fig-sub">
          Mean gap to the LP optimum of the Lagrangian bound at a fixed inner-iteration budget, two constraints, 50 seeds and 100 multiplier steps per
          model. Log scale, lower is tighter.
        </span>
      </figcaption>
      <div class="ndb-fig-tools">
        <div class="ndb-seg" data-seg="cmpe" role="group" aria-label="Inner JGLP iterations">
          <button
            type="button"
            aria-pressed="true"
            data-v="0"
            data-title="With two constraints, the adapted network is the tightest start on every grid and segmentation model"
            data-note="At 10 inner iterations NN+TTA is 9× to 150× tighter than JGLP+WS on the grid and segmentation models, where reusing a stale solution is worse than starting from zero. On the Bayesian networks the two are within a factor of 3."
          >
            10 iterations
          </button>
          <button
            type="button"
            aria-pressed="false"
            data-v="1"
            data-title="With two constraints, the adapted network is the tightest start on every grid and segmentation model"
            data-note="At 50 inner iterations the ordering holds: NN+TTA is 3.6× to 130× tighter than JGLP+WS on the grid and segmentation models. On the Bayesian networks the two are within a factor of 2."
          >
            50 iterations
          </button>
          <button
            type="button"
            aria-pressed="false"
            data-v="2"
            data-title="With two constraints, the adapted network is the tightest start on every grid and segmentation model"
            data-note="At 100 inner iterations NN+TTA is still 2× to 120× tighter than JGLP+WS on the grid and segmentation models. On the Bayesian networks the two are within a factor of 4."
          >
            100 iterations
          </button>
        </div>
        <ul class="ndb-legend">
          <li><span class="ndb-key-dot"></span>NN+TTA, adapted network</li>
          <li><span class="ndb-key-ring"></span>JGLP+WS, reuse the previous step</li>
          <li><span class="ndb-key-dot ctx"></span>JGLP from zero</li>
        </ul>
      </div>
      <div class="ndb-plot" data-chart="cmpe"></div>
      <p class="ndb-fig-note" id="ndb-cmpe-note">
        At 10 inner iterations NN+TTA is 9&times; to 150&times; tighter than JGLP+WS on the grid and segmentation models, where reusing a stale
        solution is worse than starting from zero. On the Bayesian networks the two are within a factor of 3.
      </p>
      <details class="ndb-tableview">
        <summary>View as table, all four methods and three budgets</summary>
        <div class="ndb-table-wrap">
          <table class="ndb-data">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">JGLP from zero</th>
                <th scope="col">NN, frozen</th>
                <th scope="col">JGLP+WS</th>
                <th scope="col">NN+TTA</th>
                <th scope="col">Paired median, NN+TTA against JGLP+WS</th>
              </tr>
            </thead>
            <tbody>
              <tr class="ndb-grp"><td colspan="6">Bayesian networks</td></tr>
              <tr><td>BN_9</td><td>0.179 &plusmn; 0.090</td><td>0.167 &plusmn; 0.074</td><td>0.028 &plusmn; 0.046</td><td class="ndb-yes">0.021 &plusmn; 0.046</td><td>+0.60 [+0.09, +0.89]</td></tr>
              <tr><td>BN_12</td><td>0.622 &plusmn; 0.152</td><td>0.523 &plusmn; 0.136</td><td>0.082 &plusmn; 0.095</td><td class="ndb-yes">0.097 &plusmn; 0.126</td><td>+0.16 [&minus;0.02, +0.30]</td></tr>
              <tr><td>BN_13</td><td>0.461 &plusmn; 0.127</td><td>0.351 &plusmn; 0.123</td><td>0.065 &plusmn; 0.096</td><td class="ndb-yes">0.044 &plusmn; 0.082</td><td>+0.31 [+0.11, +0.46]</td></tr>
              <tr><td>BN_14</td><td>0.305 &plusmn; 0.126</td><td>0.240 &plusmn; 0.121</td><td>0.072 &plusmn; 0.110</td><td class="ndb-yes">0.027 &plusmn; 0.071</td><td>+1.15* [+0.73, +1.52]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Image segmentation</td></tr>
              <tr><td>Seg_12</td><td>0.709 &plusmn; 0.721</td><td>1.05 &plusmn; 0.969</td><td>6.32 &plusmn; 3.47</td><td class="ndb-yes">0.129 &plusmn; 0.362</td><td>+3.44* [+3.36, +3.55]</td></tr>
              <tr><td>Seg_14</td><td>0.828 &plusmn; 1.02</td><td>0.832 &plusmn; 0.879</td><td>9.49 &plusmn; 5.87</td><td class="ndb-yes">0.083 &plusmn; 0.314</td><td>+3.66* [+3.53, +3.70]</td></tr>
              <tr><td>Seg_16</td><td>2.37 &plusmn; 2.08</td><td>1.51 &plusmn; 1.58</td><td>9.02 &plusmn; 5.04</td><td class="ndb-yes">0.220 &plusmn; 0.676</td><td>+3.21* [+3.16, +3.25]</td></tr>
              <tr><td>Seg_18</td><td>0.883 &plusmn; 0.830</td><td>0.628 &plusmn; 0.586</td><td>6.19 &plusmn; 3.12</td><td class="ndb-yes">0.085 &plusmn; 0.262</td><td>+3.00* [+2.92, +3.07]</td></tr>
              <tr><td>Seg_19</td><td>2.54 &plusmn; 3.53</td><td>2.06 &plusmn; 2.59</td><td>12.0 &plusmn; 8.07</td><td class="ndb-yes">0.436 &plusmn; 1.25</td><td>+3.30* [+3.27, +3.37]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Grid Markov random fields</td></tr>
              <tr><td>Grids_26</td><td>36.1 &plusmn; 53.0</td><td>37.0 &plusmn; 52.8</td><td>429 &plusmn; 371</td><td class="ndb-yes">16.0 &plusmn; 34.1</td><td>+3.35* [+3.00, +3.45]</td></tr>
              <tr><td>Grids_28</td><td>82.7 &plusmn; 120</td><td>84.2 &plusmn; 120</td><td>1,019 &plusmn; 885</td><td class="ndb-yes">53.0 &plusmn; 90.6</td><td>+1.90* [+1.53, +2.26]</td></tr>
              <tr><td>Grids_29</td><td>7.71 &plusmn; 11.9</td><td>8.30 &plusmn; 11.9</td><td>92.5 &plusmn; 80.5</td><td class="ndb-yes">1.60 &plusmn; 5.65</td><td>+3.23* [+3.21, +3.28]</td></tr>
              <tr><td>grid10&times;10.f5</td><td>0.172 &plusmn; 0.280</td><td>0.244 &plusmn; 0.244</td><td>2.30 &plusmn; 2.11</td><td class="ndb-yes">0.015 &plusmn; 0.072</td><td>+3.24* [+3.11, +3.36]</td></tr>
              <tr><td>grid20&times;20.f5 (same file as Grids_29)</td><td>7.71 &plusmn; 11.9</td><td>8.33 &plusmn; 11.9</td><td>92.5 &plusmn; 80.5</td><td class="ndb-yes">1.60 &plusmn; 5.65</td><td>+3.24* [+3.20, +3.29]</td></tr>
              <tr><td>grid20&times;20.f10</td><td>207 &plusmn; 202</td><td>205 &plusmn; 202</td><td>913 &plusmn; 526</td><td class="ndb-yes">102 &plusmn; 134</td><td>+1.43* [+1.35, +1.49]</td></tr>
            </tbody>
            <caption>
              10 inner JGLP iterations, two constraints. Mean &plusmn; standard deviation of the gap to the LP optimum over 5,000 trials per cell. The last
              column is the median over seeds of log&#8321;&#8320;(JGLP+WS gap &divide; NN+TTA gap) with its 95% interval; an asterisk marks significance
              after Holm correction.
            </caption>
          </table>

          <table class="ndb-data" style="margin-top: 22px">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">JGLP from zero</th>
                <th scope="col">NN, frozen</th>
                <th scope="col">JGLP+WS</th>
                <th scope="col">NN+TTA</th>
                <th scope="col">Paired median, NN+TTA against JGLP+WS</th>
              </tr>
            </thead>
            <tbody>
              <tr class="ndb-grp"><td colspan="6">Bayesian networks</td></tr>
              <tr><td>BN_9</td><td>0.053 &plusmn; 0.062</td><td>0.027 &plusmn; 0.035</td><td>0.002 &plusmn; 0.007</td><td class="ndb-yes">0.005 &plusmn; 0.016</td><td>&minus;0.23 [&minus;0.55, +0.12]</td></tr>
              <tr><td>BN_12</td><td>0.207 &plusmn; 0.068</td><td>0.164 &plusmn; 0.065</td><td>0.030 &plusmn; 0.038</td><td class="ndb-yes">0.046 &plusmn; 0.054</td><td>&minus;0.03 [&minus;0.16, +0.06]</td></tr>
              <tr><td>BN_13</td><td>0.121 &plusmn; 0.109</td><td>0.063 &plusmn; 0.051</td><td>0.015 &plusmn; 0.030</td><td class="ndb-yes">0.014 &plusmn; 0.027</td><td>&minus;0.02 [&minus;0.14, +0.16]</td></tr>
              <tr><td>BN_14</td><td>0.050 &plusmn; 0.082</td><td>0.024 &plusmn; 0.033</td><td>0.007 &plusmn; 0.022</td><td class="ndb-yes">0.005 &plusmn; 0.018</td><td>+0.12 [&minus;0.13, +1.05]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Image segmentation</td></tr>
              <tr><td>Seg_12</td><td>0.094 &plusmn; 0.179</td><td>0.168 &plusmn; 0.333</td><td>0.537 &plusmn; 0.598</td><td class="ndb-yes">0.022 &plusmn; 0.088</td><td>+4.85* [+4.60, +5.11]</td></tr>
              <tr><td>Seg_14</td><td>0.023 &plusmn; 0.063</td><td>0.017 &plusmn; 0.051</td><td>0.389 &plusmn; 0.446</td><td class="ndb-yes">0.003 &plusmn; 0.022</td><td>+4.07* [+3.87, +4.21]</td></tr>
              <tr><td>Seg_16</td><td>0.185 &plusmn; 0.263</td><td>0.087 &plusmn; 0.176</td><td>0.418 &plusmn; 0.346</td><td class="ndb-yes">0.017 &plusmn; 0.076</td><td>+3.58* [+3.45, +3.70]</td></tr>
              <tr><td>Seg_18</td><td>0.057 &plusmn; 0.116</td><td>0.031 &plusmn; 0.062</td><td>0.219 &plusmn; 0.274</td><td class="ndb-yes">0.004 &plusmn; 0.026</td><td>+3.28* [+2.99, +3.51]</td></tr>
              <tr><td>Seg_19</td><td>0.600 &plusmn; 1.10</td><td>0.467 &plusmn; 0.864</td><td>1.04 &plusmn; 1.29</td><td class="ndb-yes">0.188 &plusmn; 0.534</td><td>+3.80* [+3.63, +3.90]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Grid Markov random fields</td></tr>
              <tr><td>Grids_26</td><td>4.42 &plusmn; 11.5</td><td>4.43 &plusmn; 11.5</td><td>13.8 &plusmn; 13.3</td><td class="ndb-yes">2.13 &plusmn; 7.35</td><td>+3.33* [+3.13, +3.59]</td></tr>
              <tr><td>Grids_28</td><td>9.15 &plusmn; 24.4</td><td>9.18 &plusmn; 24.5</td><td>30.3 &plusmn; 28.4</td><td class="ndb-yes">6.23 &plusmn; 18.7</td><td>+3.32* [+2.85, +3.49]</td></tr>
              <tr><td>Grids_29</td><td>0.775 &plusmn; 2.48</td><td>0.781 &plusmn; 2.43</td><td>2.84 &plusmn; 3.41</td><td class="ndb-yes">0.163 &plusmn; 1.07</td><td>+3.13* [+3.01, +3.37]</td></tr>
              <tr><td>grid10&times;10.f5</td><td>0.044 &plusmn; 0.183</td><td>0.005 &plusmn; 0.037</td><td>0.022 &plusmn; 0.076</td><td class="ndb-yes">3.9&times;10<sup>&minus;4</sup> &plusmn; 0.009</td><td>+2.83* [+2.59, +3.21]</td></tr>
              <tr><td>grid20&times;20.f5 (same file as Grids_29)</td><td>0.775 &plusmn; 2.48</td><td>0.774 &plusmn; 2.45</td><td>2.84 &plusmn; 3.41</td><td class="ndb-yes">0.162 &plusmn; 1.07</td><td>+3.17* [+3.04, +3.35]</td></tr>
              <tr><td>grid20&times;20.f10</td><td>64.5 &plusmn; 68.2</td><td>63.6 &plusmn; 68.4</td><td>150 &plusmn; 49.8</td><td class="ndb-yes">41.9 &plusmn; 52.8</td><td>+0.84* [+0.78, +0.89]</td></tr>
            </tbody>
            <caption>
              50 inner JGLP iterations, two constraints. Mean &plusmn; standard deviation of the gap to the LP optimum over 5,000 trials per cell. The last
              column is the median over seeds of log&#8321;&#8320;(JGLP+WS gap &divide; NN+TTA gap) with its 95% interval; an asterisk marks significance
              after Holm correction.
            </caption>
          </table>

          <table class="ndb-data" style="margin-top: 22px">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">JGLP from zero</th>
                <th scope="col">NN, frozen</th>
                <th scope="col">JGLP+WS</th>
                <th scope="col">NN+TTA</th>
                <th scope="col">Paired median, NN+TTA against JGLP+WS</th>
              </tr>
            </thead>
            <tbody>
              <tr class="ndb-grp"><td colspan="6">Bayesian networks</td></tr>
              <tr><td>BN_9</td><td>0.026 &plusmn; 0.055</td><td>0.009 &plusmn; 0.019</td><td>5.3&times;10<sup>&minus;4</sup> &plusmn; 0.003</td><td class="ndb-yes">0.002 &plusmn; 0.008</td><td>&minus;0.04 [&minus;0.25, &minus;0.01]</td></tr>
              <tr><td>BN_12</td><td>0.107 &plusmn; 0.052</td><td>0.087 &plusmn; 0.047</td><td>0.019 &plusmn; 0.026</td><td class="ndb-yes">0.029 &plusmn; 0.034</td><td>&minus;0.10 [&minus;0.30, +0.01]</td></tr>
              <tr><td>BN_13</td><td>0.055 &plusmn; 0.107</td><td>0.025 &plusmn; 0.028</td><td>0.007 &plusmn; 0.015</td><td class="ndb-yes">0.007 &plusmn; 0.015</td><td>&minus;0.04 [&minus;0.11, &minus;0.00]</td></tr>
              <tr><td>BN_14</td><td>0.020 &plusmn; 0.076</td><td>0.007 &plusmn; 0.014</td><td>0.002 &plusmn; 0.009</td><td class="ndb-yes">0.002 &plusmn; 0.008</td><td>&minus;0.00 [&minus;0.01, +0.09]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Image segmentation</td></tr>
              <tr><td>Seg_12</td><td>0.022 &plusmn; 0.076</td><td>0.055 &plusmn; 0.160</td><td>0.124 &plusmn; 0.226</td><td class="ndb-yes">0.006 &plusmn; 0.038</td><td>+4.61* [+4.09, +5.13]</td></tr>
              <tr><td>Seg_14</td><td>0.003 &plusmn; 0.018</td><td>0.002 &plusmn; 0.015</td><td>0.030 &plusmn; 0.084</td><td class="ndb-yes">8.5&times;10<sup>&minus;4</sup> &plusmn; 0.009</td><td>+2.23* [+1.91, +2.41]</td></tr>
              <tr><td>Seg_16</td><td>0.014 &plusmn; 0.059</td><td>0.009 &plusmn; 0.048</td><td>0.019 &plusmn; 0.066</td><td class="ndb-yes">0.001 &plusmn; 0.015</td><td>+2.08* [+1.70, +3.05]</td></tr>
              <tr><td>Seg_18</td><td>0.003 &plusmn; 0.027</td><td>0.002 &plusmn; 0.007</td><td>0.018 &plusmn; 0.041</td><td class="ndb-yes">3.6&times;10<sup>&minus;4</sup> &plusmn; 0.005</td><td>+2.34* [+1.74, +3.35]</td></tr>
              <tr><td>Seg_19</td><td>0.305 &plusmn; 0.691</td><td>0.235 &plusmn; 0.558</td><td>0.371 &plusmn; 0.766</td><td class="ndb-yes">0.125 &plusmn; 0.382</td><td>+2.68* [+2.47, +3.76]</td></tr>
              <tr class="ndb-grp"><td colspan="6">Grid Markov random fields</td></tr>
              <tr><td>Grids_26</td><td>0.664 &plusmn; 2.63</td><td>0.663 &plusmn; 2.63</td><td>1.30 &plusmn; 2.84</td><td class="ndb-yes">0.337 &plusmn; 1.86</td><td>+3.60* [+3.21, +4.02]</td></tr>
              <tr><td>Grids_28</td><td>1.05 &plusmn; 4.68</td><td>1.06 &plusmn; 4.70</td><td>2.46 &plusmn; 5.10</td><td class="ndb-yes">0.717 &plusmn; 3.79</td><td>+3.76* [+3.35, +4.09]</td></tr>
              <tr><td>Grids_29</td><td>0.122 &plusmn; 0.588</td><td>0.121 &plusmn; 0.572</td><td>0.301 &plusmn; 0.730</td><td class="ndb-yes">0.024 &plusmn; 0.236</td><td>+2.91* [+2.24, +3.70]</td></tr>
              <tr><td>grid10&times;10.f5</td><td>0.041 &plusmn; 0.180</td><td>1.4&times;10<sup>&minus;4</sup> &plusmn; 0.001</td><td>7.0&times;10<sup>&minus;4</sup> &plusmn; 0.005</td><td class="ndb-yes">6.0&times;10<sup>&minus;6</sup> &plusmn; 2.6&times;10<sup>&minus;4</sup></td><td>+2.00* [+1.66, +2.24]</td></tr>
              <tr><td>grid20&times;20.f5 (same file as Grids_29)</td><td>0.122 &plusmn; 0.588</td><td>0.121 &plusmn; 0.579</td><td>0.301 &plusmn; 0.730</td><td class="ndb-yes">0.024 &plusmn; 0.237</td><td>+2.96* [+2.20, +3.70]</td></tr>
              <tr><td>grid20&times;20.f10</td><td>33.9 &plusmn; 39.4</td><td>33.5 &plusmn; 39.5</td><td>48.6 &plusmn; 29.9</td><td class="ndb-yes">24.5 &plusmn; 32.5</td><td>+0.51* [+0.46, +0.58]</td></tr>
            </tbody>
            <caption>
              100 inner JGLP iterations, two constraints. Mean &plusmn; standard deviation of the gap to the LP optimum over 5,000 trials per cell. The last
              column is the median over seeds of log&#8321;&#8320;(JGLP+WS gap &divide; NN+TTA gap) with its 95% interval; an asterisk marks significance
              after Holm correction.
            </caption>
          </table>
        </div>
      </details>
      <p class="ndb-fig-src">Source: Tables 2, 3 and 33. The chart shows the 14 distinct models; the table also lists the duplicate row and the frozen network.</p>
    </figure>

    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          The adaptation is there for a reason. Offline training samples multipliers between 0 and 1, but gradient descent at test time is unconstrained
          above: 36% of single-constraint queries and 25% of two-constraint queries land beyond 1, with maxima of 36.1 and 19.4. A frozen network
          there predicts messages fitted to a different Lagrangian. The bound stays valid but loosens, and the replay buffer refits the network to
          where the trajectory has actually been.
        </p>
        <p>
          Paired per seed, NN+TTA beats JGLP+WS on every grid and segmentation model, by a median of 1.4 to 3.7 orders of
          magnitude at 10 inner iterations with two constraints and 1.8 to 4.4 with one. On Bayesian networks, where successive multiplier steps have
          nearby optima, carrying the previous solution forward is comparable with two constraints (the only significant paired difference is on BN_14
          at 10 inner iterations, in favor of NN+TTA) and better by three to four orders of magnitude with one at 10 inner iterations. Against plain zero-initialized JGLP, the adapted network is tighter on every non-degenerate model, by roughly an order of magnitude at
          50 inner iterations on the Bayesian-network and segmentation models.
        </p>
      </div>
      <aside class="ndb-side">
        <p class="ndb-ref">
          In the paper: paired statistics in Appendix B.25, Table 33. The single-constraint results are in Table 24. Zero initialization wins only on
          the two degenerate grid40&times;40 models.
        </p>
      </aside>
    </div>

  </section>

  <section class="ndb-sec" id="ndb-limits" aria-labelledby="ndb-h-limits">
    <h2 id="ndb-h-limits">Where it helps and where it does not</h2>
    <div class="ndb-cols">
      <div class="ndb-prose"><p>The paper states the scope of its claims directly, including two negative results. So does this page.</p></div>
      <aside class="ndb-side"><p class="ndb-ref">In the paper: Section 6, Limitations and Outlook, with the supporting experiments in Appendix B.</p></aside>
    </div>
    <ul class="ndb-limits">
      <li>
        <h3>One network per graph</h3>
        <p>
          The MLP is tied to a join graph. A new topology, or the same graph at a different \(i\)-bound, needs retraining, so the amortization is over
          repeated queries on a fixed graph. A graph neural network over the join graph keeps the guarantee on graphs it has never seen, but ours was not
          tight on them: it improved on the mini-bucket start on 0 of 54 held-out instances. Cross-topology transfer is the main open problem.
        </p>
        <span class="ndb-ref">Section 6 and Appendix B.30</span>
      </li>
      <li>
        <h3>Early iterations only</h3>
        <p>
          Both starts descend the same convex objective to the same optimum. The warm start buys the first few tens of iterations, not the converged
          bound, and at tight tolerances zero initialization often gets there first.
        </p>
        <span class="ndb-ref">Section 6, Tables 15 and 31</span>
      </li>
      <li>
        <h3>Nothing to gain on degenerate models</h3>
        <p>
          Where the mini-bucket bound already sits at the LP optimum, as on grid10&times;10 and grid40&times;40.f2, no reparameterization can improve it
          and the network cannot help.
        </p>
        <span class="ndb-ref">Sections 4.1 and 6</span>
      </li>
      <li>
        <h3>Wall-clock dominance is not the claim</h3>
        <p>
          Counting the one-off training, a frozen network pays for itself at a practical query count only on the four Bayesian networks, after 3,215 to
          26,968 queries at a \(10^{-2}\) target with one constraint. Test-time adaptation costs 63 to 276 ms per step on the two models timed and repays that only on a large model at a loose
          target. The claim is bound quality at a fixed iteration budget.
        </p>
        <span class="ndb-ref">Appendix B.6, Tables 14 and 15</span>
      </li>
      <li>
        <h3>Reusing the last solution is hard to beat on Bayesian networks</h3>
        <p>
          When successive multiplier steps have nearby optima, the previous step&rsquo;s messages are already a good start. The learned prior dominates
          where the trajectory drifts. Adding the two together directly was worse than either alone on all 24 benchmarks tried, although the bound
          stayed valid.
        </p>
        <span class="ndb-ref">Section 6 and Appendix B.23</span>
      </li>
      <li>
        <h3>More data and bigger networks do not help much</h3>
        <p>
          The iteration-10 gain is already saturated with 10 training configurations. Across an 18-fold range in parameter count it varies by at most
          0.385 orders of magnitude within a model, and by more than a full order between models. The network does not reach the optimal bound even on
          its own training instances, so the limit is the message predictor, not the data.
        </p>
        <span class="ndb-ref">Appendix B.27, Tables 35 to 39</span>
      </li>
    </ul>

    <div class="ndb-also">
      <h3>Also in the appendix</h3>
      <ul>
        <li><b>Adaptation needs a trajectory.</b> On independent MAP queries, replay-buffer adaptation gave marginal to no benefit (B.19).</li>
        <li><b>Constrained MAP without an LP.</b> In a six-model pilot, a pipeline trained only on the smooth dual matched or exceeded the LP-supervised one on the four non-degenerate models (B.20, B.28).</li>
        <li><b>A root bound for search.</b> At the root of AND/OR branch-and-bound, the forward pass was tighter than the mini-bucket bound on most queries (B.8).</li>
        <li><b>Eleven ablations.</b> Loss weighting, gradient steps, replay size, architecture, target type and multiplier range (B.13).</li>
        <li><b>Seed stability.</b> Raising five models from 100 to 1,000 seeds moved one estimate materially, Seg_14&rsquo;s median effect, from 8.6&times; to 6.3&times; (B.17).</li>
        <li><b>Double precision matters.</b> In single precision the antisymmetric cancellation carries an error of about \(10^{-7}\), which dominates near convergence (B.29).</li>
        <li><b>Not monotone in the evidence.</b> The network predicts messages, not bound values, and its bound does not move monotonically as variables are observed (B.9).</li>
        <li><b>Evidence encoding.</b> One scalar per variable. One-hot encoding is the principled extension for categorical variables (B.14).</li>
        <li><b>An adversarial image pilot.</b> Constrained MAP on a FashionMNIST classifier ran cleanly but was degenerate, so it shows applicability, not a speedup (B.12).</li>
        <li><b>Full benchmark suite.</b> Forty rows, 36 distinct models, including ten Promedas networks and one protein-folding network, with per-row settings (B.2, B.10).</li>
      </ul>
    </div>

  </section>

  <section class="ndb-sec" id="ndb-beyond" aria-labelledby="ndb-h-beyond">
    <h2 id="ndb-h-beyond">The construction is not specific to JGLP</h2>
    <div class="ndb-cols">
      <div class="ndb-prose">
        <p>
          Any Lagrangian dual whose decomposition passes antisymmetric messages admits the same parameterization. That includes dual decomposition,
          TRW-BP, weighted constraint satisfaction, and minimum-cost flow, where the LP dual already carries antisymmetric variables on edges. In each
          case the architecture and the self-supervised loss stay the same and only the scatter matrix \(A\) changes. Our experiments cover the
          graphical-model benchmarks above; the other settings are structural observations, not results.
        </p>
      </div>
      <aside class="ndb-side"><p class="ndb-ref">In the paper: Section 6, Beyond JGLP.</p></aside>
    </div>
  </section>

  <section class="ndb-sec ndb-abstract" id="ndb-paper" aria-labelledby="ndb-h-abstract">
    <h2 id="ndb-h-abstract">Abstract</h2>
    <div class="ndb-cols">
      <div>
        <p>
          We present Neural Dual Bounds, a calibration-free framework that produces deterministic upper bounds for MAP inference in probabilistic
          graphical models using a single neural-network forward pass. The framework trains a network to output the edge messages of a mini-bucket
          style upper bound on a given join-graph decomposition in a self-supervised manner by directly minimizing a smooth dual objective. The output
          of this network can be used at test time to warm-start a standard JGLP optimizer. Across diverse benchmarks, this warm start yields dual gaps
          that are orders of magnitude tighter than those from zero initialization, with the largest gains in the early-iteration regime. We also apply
          our framework for the constrained MAP (CMPE) task, where neural warm starts with test-time adaptation are comparable to the adaptive baseline
          on Bayesian networks and achieve the tightest dual gaps, by one to two orders of magnitude, on the grid and segmentation families.
        </p>
        <ul class="ndb-res">
          <li>
            <b>Paper</b>
            <span><a href="{{ '/assets/pdf/vyas2026neural.pdf' | relative_url }}">Camera-ready PDF</a>, 46 pages with the appendix.</span>
          </li>
          <li>
            <b>Video</b>
            <span>
              <a href="https://recorder-v3.slideslive.com/?share=115623&amp;s=d3f4f6d9-5b10-481e-86d6-8b44aef29d86">Video presentation on SlidesLive</a>, recorded for NeurIPS 2026.
            </span>
          </li>
          <li>
            <b>OpenReview</b>
            <span><a href="https://openreview.net/forum?id=fdwZvjybdN">OpenReview forum</a>.</span>
          </li>
          <li>
            <b>NeurIPS</b>
            <span>
              <a href="https://neurips.cc/virtual/2026/poster/150753">Poster page on neurips.cc</a>. Poster session on December 10, 2026 in Atlanta.
            </span>
          </li>
          <li>
            <b>Code</b>
            <span>Included in the paper&rsquo;s supplementary material.</span>
          </li>
        </ul>
      </div>
      <aside class="ndb-paper-card">
        <a href="{{ '/assets/pdf/vyas2026neural.pdf' | relative_url }}" aria-label="Open the paper (PDF)">
          <img
            src="{{ '/assets/img/projects/neural-dual-bounds/paper-first-page.jpg' | relative_url }}"
            width="560"
            height="725"
            alt="First page of the Neural Dual Bounds paper, with title, authors and abstract."
            loading="lazy"
          >
        </a>
      </aside>
    </div>
  </section>

  <section class="ndb-sec" id="ndb-cite" aria-labelledby="ndb-h-cite">
    <h2 id="ndb-h-cite">Cite this paper</h2>
    <div class="ndb-bib">
      <pre id="ndb-bibtex">@inproceedings{vyas2026neural,
  title     = {Neural Dual Bounds: Valid-by-Construction {JGLP}
               Warm-Starts for {MAP} and Constrained {MAP}},
  author    = {Vyas, Akshay and Arya, Shivvrat and Malhotra, Brij
               and Rahman, Tahrima and Gogate, Vibhav
               and Ruozzi, Nicholas},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026}
}</pre>
      <button type="button" class="ndb-btn ndb-btn-sm" data-copy-from="ndb-bibtex">Copy BibTeX</button>
    </div>
    <p class="ndb-ack">
      This work was funded in part by the DARPA ANSR, CODORD, and CLARA programs under Awards FA8750-23-2-0004, HR00112590089, and HR0011269E224,
      respectively, and by the NSF grant 2327245.
    </p>
  </section>
</div>

<script type="application/json" id="ndb-data">{{ site.data.neural_dual_bounds | jsonify }}</script>
<script defer src="{{ '/assets/js/neural-dual-bounds.js' | relative_url | bust_file_cache }}"></script>
