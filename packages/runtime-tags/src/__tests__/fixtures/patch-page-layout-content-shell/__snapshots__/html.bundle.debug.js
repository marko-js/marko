// tags/layout.marko
const $template$1 = "<main><!></main>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/layout.marko": "__tests__/tags/layout.marko;D%;<main><!></main>" });
var layout_default = _template("__tests__/tags/layout.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/tags/layout.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<html><body>${_w0}</body></html>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `E/${_w0}&m`)("D%l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content !__tests__/template.marko_1;D%c%l ;<p><!> <!></p><button>+</button>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `E/${_w0}&m`)("D%l")};${((_w0) => `<html><body>${_w0}</body></html>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_html(`<html>${_flush_head()}<body>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	layout_default({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		let n = 0;
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope1_id, "#text/1", n, 2)}</p><button>+</button>${_el_mark($scope1_id, "#button/2")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:3/subscribe");
		_patch_let($scope1_id, "__tests__/template.marko_1_n#3/fill", n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			n,
			_: $wi__input_label && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "3:6", { n: "4:12" }), $cg__input_label && "__tests__/template.marko_1_input_label#0:3/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_trailers("</body></html>");
	_scope($scope0_id, {
		"ClosureScopes:input_label/4": $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0);
}, 1);
