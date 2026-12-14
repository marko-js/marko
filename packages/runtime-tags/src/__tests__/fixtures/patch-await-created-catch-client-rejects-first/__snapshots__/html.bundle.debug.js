// tags/result.marko
const $template$1 = "<button>next</button><!><!>";
const $walks$1 = " b%c";
function load(id) {
	const error = new Error(id);
	return typeof document === "undefined" ? new Promise((_, reject) => setImmediate(() => setImmediate(() => reject(error)))) : Promise.reject(error);
}
const $setup$1 = [[[
	"PatchTryBody:#text/1",
	"__tests__/tags/result.marko_1*content",
	"__tests__/tags/result.marko_2*content"
]], ["__tests__/tags/result.marko_0"]];
_shells({
	"__tests__/tags/result.marko_3*content": "__tests__/tags/result.marko_3*content;D ;<p> </p>",
	"__tests__/tags/result.marko_2*content": "__tests__/tags/result.marko_2*content",
	"__tests__/tags/result.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/result.marko_3*content"], "__tests__/tags/result.marko_1_id#0:2/subscribe"]], ";b%;<!><!><!>"],
	"__tests__/tags/result.marko": [$setup$1, "; b%;<button>next</button><!><!>"]
});
var result_default = _template("__tests__/tags/result.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $id__closures = new Set();
	let id = "first";
	_html(`<button>next</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", load(id), (value) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "#text/0", value)}</p>`);
			_scope($scope3_id, {}, "__tests__/tags/result.marko", "12:4");
		}, 1, 1, 1);
		_subscribe($id__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/result.marko", "11:2"), "__tests__/tags/result.marko_1_id#0:2/subscribe", 0);
		_resume_branch($scope1_id);
	}, void 0, (error) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "#text/0", error.message, 2, 4, 0)}`);
		_scope($scope2_id, {}, "__tests__/tags/result.marko", "15:4");
	}, 0, "__tests__/tags/result.marko_2*content", "__tests__/tags/result.marko_1*content");
	_script($scope0_id, "__tests__/tags/result.marko_0");
	_patch_let($scope0_id, "__tests__/tags/result.marko_0_id#2/fill", id);
	_scope($scope0_id, { "ClosureScopes:id/3": $id__closures }, "__tests__/tags/result.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			result_default({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
