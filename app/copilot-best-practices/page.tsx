import { CodeBlock } from '@/components/CodeBlock';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react';

export default function CopilotBestPracticesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">GitHub Copilot Best Practices</h1>
        <p className="text-xl text-muted-foreground">
          Maximize your productivity with these proven Copilot techniques and workflows.
        </p>
      </div>

      {/* Setup Section */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Initial Setup</h2>
        <div className="bg-card text-card-foreground space-y-4 rounded-lg border border-border p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-foreground">VS Code Configuration</h3>
          <CodeBlock
            language="json"
            title="settings.json"
            code={`{
  "github.copilot.enable": {
    "*": true,
    "yaml": true,
    "plaintext": false,
    "markdown": true
  },
  "editor.inlineSuggest.enabled": true,
  "github.copilot.editor.enableAutoCompletions": true
}`}
          />

          <div className="mt-6">
            <h4 className="mb-3 font-semibold text-foreground">Recommended Extensions</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>GitHub Copilot</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>GitHub Copilot Chat</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>GitHub Copilot Labs (for experimental features)</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Writing Effective Comments */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Writing Effective Comments</h2>

        <div className="mb-6 grid gap-6 md:grid-cols-2">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <div className="mb-4 flex items-center space-x-2 text-green-600">
              <CheckCircle className="h-6 w-6" />
              <h3 className="text-xl font-semibold">Good Practice</h3>
            </div>
            <CodeBlock
              code={`// Function to fetch user data from API by ID
// Returns User object with name, email, and role
// Throws error if user not found or network fails
async function fetchUserById(id: string): Promise<User> {`}
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Clear, specific comments that describe the purpose, return value, and error cases.
            </p>
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <div className="mb-4 flex items-center space-x-2 text-red-600">
              <XCircle className="h-6 w-6" />
              <h3 className="text-xl font-semibold">Poor Practice</h3>
            </div>
            <CodeBlock
              code={`// get user
function fetchUserById(id) {`}
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Vague comment that doesn&apos;t provide enough context for Copilot to generate quality
              code.
            </p>
          </div>
        </div>
      </section>

      {/* Context Matters */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Providing Context</h2>

        <div className="bg-card text-card-foreground mb-6 rounded-lg border border-border p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-foreground">Keep Related Files Open</h3>
          <p className="mb-4 text-muted-foreground">
            Copilot uses context from open files. Keep relevant files open in your editor:
          </p>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Type definitions and interfaces</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Related components or functions</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>API route definitions</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Test files for the module you&apos;re working on</span>
            </li>
          </ul>
        </div>

        <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold text-foreground">
            Example: Context-Aware Development
          </h3>
          <CodeBlock
            title="types/user.ts (Keep this file open)"
            code={`export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
}`}
          />
          <div className="my-4">
            <p className="mb-2 text-sm text-muted-foreground">
              Now when you write a comment in another file:
            </p>
          </div>
          <CodeBlock
            title="services/userService.ts"
            code={`// Create a function to validate user email format and check if role is valid
// Copilot will now suggest code that uses the User interface!`}
          />
        </div>
      </section>

      {/* Keyboard Shortcuts */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Essential Keyboard Shortcuts</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">Windows/Linux</h3>
            <table className="w-full">
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="py-3 text-muted-foreground">Accept suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Tab
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Reject suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Esc
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Next suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Alt+]
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Previous suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Alt+[
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Open Copilot Chat</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Ctrl+I
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">macOS</h3>
            <table className="w-full">
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="py-3 text-muted-foreground">Accept suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Tab
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Reject suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Esc
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Next suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Option+]
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Previous suggestion</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Option+[
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-muted-foreground">Open Copilot Chat</td>
                  <td className="rounded border border-border bg-muted px-2 py-3 font-mono text-sm text-foreground">
                    Cmd+I
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Advanced Techniques */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Advanced Techniques</h2>

        <div className="space-y-6">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <div className="mb-4 flex items-start space-x-3">
              <Lightbulb className="mt-1 h-6 w-6 text-yellow-500" />
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Test-Driven Development with Copilot
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Write tests first, then let Copilot help implement the function.
                </p>
              </div>
            </div>
            <CodeBlock
              code={`// Write the test first
describe('calculateDiscount', () => {
  it('should apply 10% discount for orders over $100', () => {
    expect(calculateDiscount(150, 'SAVE10')).toBe(135);
  });
  
  it('should return original price for invalid coupon', () => {
    expect(calculateDiscount(150, 'INVALID')).toBe(150);
  });
});

// Now write a comment and let Copilot suggest the implementation
// Function to calculate discount based on order total and coupon code
function calculateDiscount(total: number, couponCode: string): number {
  // Copilot will suggest implementation based on the tests!
}`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <div className="mb-4 flex items-start space-x-3">
              <Lightbulb className="mt-1 h-6 w-6 text-yellow-500" />
              <div>
                <h3 className="text-xl font-semibold text-foreground">Function Signature First</h3>
                <p className="mt-2 text-muted-foreground">
                  Define the function signature with types before implementation.
                </p>
              </div>
            </div>
            <CodeBlock
              code={`// Define complete type signature
async function fetchUserPosts(
  userId: string,
  options: { limit?: number; offset?: number; sortBy?: 'date' | 'likes' }
): Promise<Post[]> {
  // Now Tab through Copilot's suggestions
  // It understands the types and will suggest appropriate implementation
}`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <div className="mb-4 flex items-start space-x-3">
              <Lightbulb className="mt-1 h-6 w-6 text-yellow-500" />
              <div>
                <h3 className="text-xl font-semibold text-foreground">Pattern Recognition</h3>
                <p className="mt-2 text-muted-foreground">
                  Establish patterns in your code and Copilot will follow them.
                </p>
              </div>
            </div>
            <CodeBlock
              code={`// First function - establish the pattern
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return emailRegex.test(email);
};

// Second function - Copilot recognizes the pattern
export const validatePhone = (phone: string): boolean => {
  // Copilot will suggest similar validation pattern
  
// Third function - pattern continues
export const validateZipCode = (zipCode: string): boolean => {
  // Copilot continues the established pattern`}
            />
          </div>
        </div>
      </section>

      {/* Common Pitfalls */}
      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Common Pitfalls to Avoid</h2>

        <div className="space-y-4">
          <div className="border-l-4 border-destructive bg-destructive/10 p-4">
            <div className="flex items-start">
              <XCircle className="mr-3 mt-0.5 h-5 w-5 text-destructive" />
              <div>
                <h4 className="font-semibold text-destructive">Blindly Accepting Suggestions</h4>
                <p className="mt-1 text-muted-foreground">
                  Always review Copilot&apos;s suggestions. It can make mistakes or suggest outdated
                  patterns.
                </p>
              </div>
            </div>
          </div>

          <div className="border-l-4 border-destructive bg-destructive/10 p-4">
            <div className="flex items-start">
              <XCircle className="mr-3 mt-0.5 h-5 w-5 text-destructive" />
              <div>
                <h4 className="font-semibold text-destructive">Ignoring Security</h4>
                <p className="mt-1 text-muted-foreground">
                  Copilot might suggest code with security vulnerabilities. Always validate
                  security-critical code.
                </p>
              </div>
            </div>
          </div>

          <div className="border-l-4 border-destructive bg-destructive/10 p-4">
            <div className="flex items-start">
              <XCircle className="mr-3 mt-0.5 h-5 w-5 text-destructive" />
              <div>
                <h4 className="font-semibold text-destructive">Not Providing Enough Context</h4>
                <p className="mt-1 text-muted-foreground">
                  Vague comments lead to generic suggestions. Be specific about what you need.
                </p>
              </div>
            </div>
          </div>

          <div className="border-l-4 border-destructive bg-destructive/10 p-4">
            <div className="flex items-start">
              <XCircle className="mr-3 mt-0.5 h-5 w-5 text-destructive" />
              <div>
                <h4 className="font-semibold text-destructive">Skipping Tests</h4>
                <p className="mt-1 text-muted-foreground">
                  AI-generated code still needs tests. Don&apos;t skip testing just because Copilot
                  wrote it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Practices Summary */}
      <section className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white shadow-xl">
        <h2 className="mb-6 text-3xl font-bold">Quick Reference: Best Practices</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-xl font-semibold">DO:</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Write descriptive comments before code</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Keep related files open for context</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Review all suggestions before accepting</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Use type definitions and interfaces</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Iterate through multiple suggestions</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-xl font-semibold">DON&apos;T:</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <XCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Accept suggestions without understanding</span>
              </li>
              <li className="flex items-start">
                <XCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Skip security reviews on generated code</span>
              </li>
              <li className="flex items-start">
                <XCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Use vague or unclear comments</span>
              </li>
              <li className="flex items-start">
                <XCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Forget to write tests for AI code</span>
              </li>
              <li className="flex items-start">
                <XCircle className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0" />
                <span>Ignore your project&apos;s coding standards</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
