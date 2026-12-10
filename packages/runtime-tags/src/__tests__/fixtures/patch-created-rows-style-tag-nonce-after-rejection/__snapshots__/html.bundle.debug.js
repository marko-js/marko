// tags/v:holder.marko.css
var v_holder_marko_default = "\n    .zFor { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19style-19tag-19nonce-19after-19rejection-1btags-1bholder-1amarko_0); }\n  ";

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko_1*shell": "__tests__/tags/holder.marko_1*shell PatchStyleShell:=#style/0; bD ;<style></style><p class=zFor> </p>"
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_tint = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.tint, $scope1_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19style-19tag-19nonce-19after-19rejection-1btags-1bholder-1amarko_0", $scope0_reason, 1)};`)}${_el_mark($scope1_id, "#style/0", _write_guard($scope0_reason, 1))}<p class=zFor>${_text_mark($scope1_id, "#text/1", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/holder.marko_1_input_tint#0:4/setup");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "1:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/holder.marko_1*shell", $scope0_reason, 0);
	$fg__input_tint && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/holder.marko_1_input_tint#0:4/setup", "input_tint");
	_scope($scope0_id, { input_tint: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.tint }, "__tests__/tags/holder.marko", 0, { input_tint: ["input.tint"] }) || $fg__input_tint && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_tint", input.tint, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<i> </i>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<u> </u>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tint = _write_guard($scope0_reason, 0), $cg__input_tint = _client_guard($scope0_reason, 0), $wi__input_tint = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__STYLE_NONCE_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.tint, $wg__input_tint, $scope0_reason, 0)}</i>`);
			$cg__input_tint && _patch_render($scope1_id, "__tests__/template.marko_1_input_tint#0:4/setup");
			_scope($scope1_id, { _: $wi__input_tint && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "#text/0", input.tint, $wg__input_tint, $scope0_reason, 0)}</u>`);
			$cg__input_tint && _patch_render($scope2_id, "__tests__/template.marko_2_input_tint#0:4/setup");
			_scope($scope2_id, { _: $wi__input_tint && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_1*shell", "__tests__/template.marko_2*shell"], 0, 0);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
