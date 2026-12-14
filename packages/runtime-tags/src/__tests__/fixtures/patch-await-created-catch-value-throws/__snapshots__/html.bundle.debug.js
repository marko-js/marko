// tags/result.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function show(value) {
	if (!value) throw new Error("missing result");
	return value;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/result.marko_1*content",
	"__tests__/tags/result.marko_2*content"
]]];
_shells({
	"__tests__/tags/result.marko_3*content": "__tests__/tags/result.marko_3*content;D ;<p> </p>",
	"__tests__/tags/result.marko_2*content": "__tests__/tags/result.marko_2*content",
	"__tests__/tags/result.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/result.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/result.marko": [$setup$1, ";b%;<!><!><!>"]
});
var result_default = _template("__tests__/tags/result.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (item) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "#text/0", show(item), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope3_id, {}, "__tests__/tags/result.marko", "7:4");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/result.marko_1_input_promise#0:3/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/result.marko", "6:2"), _client_guard($scope0_reason, 0) && "__tests__/tags/result.marko_1_input_promise#0:3/subscribe", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, (error) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`caught ${_text_mark($scope2_id, "#text/0", error.message, 2, 4, 0)}`);
		_scope($scope2_id, {}, "__tests__/tags/result.marko", "10:4");
	}, 0, "__tests__/tags/result.marko_2*content", "__tests__/tags/result.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_promise/4": $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures }, "__tests__/tags/result.marko", 0);
});

// template.marko
const $template = "<button>clear</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>clear</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_value#0:6/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.promise;
	_html(`<button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			result_default({ promise: value });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_value#6/fill", value);
	_scope($scope0_id, { value: _write_if($scope0_reason, 1) && value }, "__tests__/template.marko", 0, { value: "1:6" });
}, 1);
