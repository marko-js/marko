// tags/v:styled.marko.css
var v_styled_marko_default = "\n  .zChild { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0); }\n";

// tags/styled.marko
const $template$2 = "<style></style><div class=zChild></div>";
const $walks$2 = " c";
const $setup$2 = [["PatchStyleShell:=#style/0"]];
_shells({ "__tests__/tags/styled.marko": "__tests__/tags/styled.marko PatchStyleShell:=#style/0; ;<style></style><div class=zChild></div>" });
var styled_default = _template("__tests__/tags/styled.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`${_style_html(`${_escape_style_value(input.tint, $scope0_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0", $scope0_reason, 0)};`)}${_el_mark($scope0_id, "#style/0", _write_guard($scope0_reason, 0))}<div class=zChild></div>`);
	_scope($scope0_id, {}, "__tests__/tags/styled.marko", 0);
});

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" c")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$2)}`]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_tint = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		styled_default({ tint: input.tint });
		_patch_child_end();
		_html(`<p>${_text_mark($scope1_id, "#text/1", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/holder.marko_1_input_tint#0:4/setup");
		_scope($scope1_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/tags/holder.marko", "1:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/holder.marko_1*shell", $scope0_reason, 0);
	$fg__input_tint && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/holder.marko_1_input_tint#0:4/setup", "input_tint");
	_scope($scope0_id, { input_tint: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.tint }, "__tests__/tags/holder.marko", 0, { input_tint: ["input.tint"] }) || $fg__input_tint && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_tint", input.tint, !_server_guard($scope0_reason, 1));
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
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
