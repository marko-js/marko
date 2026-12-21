// tags/keeper.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = [[]];
_shells({
	"__tests__/tags/keeper.marko": "__tests__/tags/keeper.marko;b%;<!><!><!>",
	"__tests__/tags/keeper.marko/shell#0": "__tests__/tags/keeper.marko/shell#0;b%;<!><!><!>"
});
var keeper_default = _template("__tests__/tags/keeper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/keeper.marko/setup/input_content#1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/keeper.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/keeper.marko/shell#0"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/keeper.marko/setup/input_content#1", "input_content");
	_scope($scope0_id, { input_content: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.content }, "__tests__/tags/keeper.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2));
});

// tags/relay.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!>`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup$2 = [
	[],
	["__tests__/tags/relay.marko/effect#0"],
	["#childScope/1>", $setup$3]
];
_shells({ "__tests__/tags/relay.marko": [$setup$2, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>toggle</button>${_w0}<!>`)($template$3)}`] });
var relay_default = _template("__tests__/tags/relay.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	keeper_default({
		open,
		content: input.content
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/tags/relay.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/relay.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/tags/relay.marko", 0, { open: "1:6" });
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko/content#0": "__tests__/tags/wrap.marko/content#0;D ;<b> </b>",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.as, {}, 2, _content_resume("__tests__/tags/wrap.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/wrap.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:4"), $cg__input_note && "__tests__/tags/wrap.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#2", "input_note"), { input_note: input.note })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.note,
		"ClosureScopes:input_note/5": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/tags/wrap.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_note#2", "input_note");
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
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_note << 1 | $uf__input_note << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		as: relay_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
