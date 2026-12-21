// tags/toggle.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $setup$3 = [[], ["__tests__/tags/toggle.marko/effect#0"]];
_shells({ "__tests__/tags/toggle.marko": "__tests__/tags/toggle.marko !__tests__/tags/toggle.marko/effect#0; b%;<button>toggle</button><!><!>" });
var toggle_default = _template("__tests__/tags/toggle.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/toggle.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/toggle.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/toggle.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/toggle.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/toggle.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/toggle.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/box.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/box.marko": "__tests__/tags/box.marko;b%;<!><!><!>" });
var box_default = _template("__tests__/tags/box.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__rest = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__rest = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { as, ...rest } = input;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : as || "div", rest, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/box.marko/setup/as+rest#0", (($fg__input_as ? " as" : "") + ($fg__rest ? " rest" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		as: _write_if($scope0_reason, 2) && $ui__input_as__OR__rest && as,
		rest: _write_if($scope0_reason, 1) && $ui__input_as__OR__rest && rest
	}, "__tests__/tags/box.marko", 0, {
		as: "1:10",
		rest: "1:17"
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:as", as, !_server_guard($scope0_reason, 1)), $fg__rest && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:rest", rest, !_server_guard($scope0_reason, 2)));
});

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/mid.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`] });
var mid_default = _template("__tests__/tags/mid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 3), $fg__input_content = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	box_default({
		as: input.as,
		title: input.title,
		content: input.content
	});
	_patch_child_end();
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/tags/mid.marko/setup/input_title+input_content#0", (($fg__input_title ? " input_title" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_title: _write_if($scope0_reason, 4) && $ui__input_title__OR__input_content && input.title,
		input_content: _write_if($scope0_reason, 3) && $ui__input_title__OR__input_content && input.content,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/mid.marko", 0, {
		input_title: ["input.title"],
		input_content: ["input.content"]
	}) || ($fg__input_title && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 3)), $fg__input_content && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3 | $uf__input_label << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	mid_default({
		as: toggle_default,
		title: input.label,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
			$wg__input_label || _resume_branch($scope1_id);
		}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#2", "input_label"), { input_label: input.label })])
	});
	_patch_child_end();
	_scope($scope0_id, {
		"ClosureScopes:input_label/4": $wi__input_label && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0);
}, 1);
