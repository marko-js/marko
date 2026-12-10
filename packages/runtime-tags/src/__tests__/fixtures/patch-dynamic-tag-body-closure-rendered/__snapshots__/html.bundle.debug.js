// tags/card.marko
const $template$2 = "<button id=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/card.marko_0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko_0; b%;<button id=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko_1_input_content#0:4/setup");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko_0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko_1_input_content#0:4/setup", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/heading.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/heading.marko_1*content": "__tests__/tags/heading.marko_1*content;b%;depth <!>",
	"__tests__/tags/heading.marko": "__tests__/tags/heading.marko;b%;<!><!><!>"
});
var heading_default = _template("__tests__/tags/heading.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_depth = _client_guard($scope0_reason, 2), $wg__input_depth = _write_guard($scope0_reason, 2), $ui__input_type = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_depth__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.type, {}, 2, _content_resume("__tests__/tags/heading.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`depth ${_text_mark($scope1_id, "#text/0", input.depth, $wg__input_depth * 2, $scope0_reason, 2)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/heading.marko_1_input_depth#0:4/subscribe", $cg__input_depth);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_depth__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/heading.marko", "1:4"), $cg__input_depth && "__tests__/tags/heading.marko_1_input_depth#0:4/subscribe", $wg__input_depth);
		$wg__input_depth || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ input_depth: input.depth }] : []), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1, 0, void 0, 0, 0, "__tests__/tags/heading.marko_1*content");
	_scope($scope0_id, {
		input_depth: _write_if($scope0_reason, 1) && ($ui__input_type || _unfilled_if($scope0_reason, 2)) && input.depth,
		"ClosureScopes:input_depth/5": _write_if($scope0_reason, 2) && $input_depth__closures
	}, "__tests__/tags/heading.marko", 0, { input_depth: ["input.depth"] }) || _filled_guard($scope0_reason, 2) && (_client_branch_if("__tests__/tags/heading.marko_1*content", $scope0_id) || $ui__input_type) && _patch_write($scope0_id, "PatchMarkedWrite:input_depth", input.depth, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/heading.marko_0_input_depth#4/subscribers", "input_depth");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_depth = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	heading_default({
		type: card_default,
		depth: input.depth
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
