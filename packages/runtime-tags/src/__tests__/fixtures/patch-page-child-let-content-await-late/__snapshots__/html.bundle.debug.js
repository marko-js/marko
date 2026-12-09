// tags/card.marko
const $template$1 = "<div><!></div><!><!>";
const $walks$1 = "D%l%c";
const $setup$1 = [[["PatchAwaitBody:#text/1", "__tests__/tags/card.marko_1*content"]]];
_shells({
	"__tests__/tags/card.marko_1*content": "__tests__/tags/card.marko_1*content __tests__/tags/card.marko_1_c#0:5/subscribe;D%;<section><!></section>",
	"__tests__/tags/card.marko": [$setup$1, ";D%l%;<div><!></div><!><!>"]
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $c__closures = new Set();
	let c = input.content;
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : c, {});
	_html("</div>");
	_await($scope0_id, "#text/1", resolveAfter("v", 1), (v) => {
		const $scope1_id = _scope_id();
		_html("<section>");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : c, {}, 8);
		_html("</section>");
		_subscribe($c__closures, _scope($scope1_id, {}, "__tests__/tags/card.marko", "5:2"), "__tests__/tags/card.marko_1_c#0:5/subscribe");
	}, 1, 0, 1, 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/card.marko_0_c#5/fill", c);
	_scope($scope0_id, { "ClosureScopes:c/6": $c__closures }, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({ content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>static ${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label * 2)}</em>`);
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:3/subscribe");
		_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:3/subscribe", $wg__input_label);
	}, $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/4": $wi__input_label && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#3/subscribers", "input_label");
}, 1);
