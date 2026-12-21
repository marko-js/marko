// tags/wrap.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<section><!></section>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main><!>${_w0}<button>Count <!></button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D%b/${_w0}& Db%m`)("D%l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<em> </em>",
	"__tests__/template.marko/content#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, `;${((_w0) => `D%b/${_w0}& Db%m`)("D%l")};${((_w0) => `<main><!>${_w0}<button>Count <!></button></main>`)($template$1)}`],
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D ;<p class=error> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_promise = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<p class=error>${_text_mark($scope1_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 0)}</p>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_error#5");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	wrap_default({ content: _content("__tests__/template.marko/content#1", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", input.promise, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "7:6");
		}, 1, 0, 0, $scope0_reason, 1);
		$cg__input_promise && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_promise#2");
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4"), $cg__input_promise && "__tests__/template.marko/subscribe/input_promise#2", 0);
		$wi__input_promise && _resume_branch($scope2_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>Count ${_text_mark($scope0_id, "#text/3", count, 2)}</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_promise/10": $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
