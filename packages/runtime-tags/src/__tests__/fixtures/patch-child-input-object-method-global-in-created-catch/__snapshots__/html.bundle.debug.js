// tags/code-block.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/code-block.marko": "__tests__/tags/code-block.marko;b%;<!><!><!>",
	"__tests__/tags/code-block.marko_1*shell": "__tests__/tags/code-block.marko_1*shell;D ;<div> </div>",
	"__tests__/tags/code-block.marko_2*shell": "__tests__/tags/code-block.marko_2*shell;D ;<span> </span>"
});
var code_block_default = _template("__tests__/tags/code-block.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_cursor__OR__input_text = _updates_from($scope0_reason, 0), $uf__input_cursor = _updates_from($scope0_reason, 1), $wi__input_cursor__OR__input_text = _write_if($scope0_reason, 0), $ui__input_cursor__OR__input_text = _unfilled_if($scope0_reason, 0), $fg__input_text = _filled_guard($scope0_reason, 2), $cg__input_text_length = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_cursor__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_cursor", input.cursor, !_server_guard($scope0_reason, 1));
	const highlight = _bind_resume(function(text) {
		return text.replace(input.cursor.test, (m) => `<b class=${$global$1.theme}>${input.cursor.content((s) => s)}</b>`);
	}, "__tests__/tags/code-block.marko_0/highlight", $scope0_id);
	_if(() => {
		if (input.text.length > 2) {
			const $scope1_id = _scope_id();
			_html(`<div>${_html_mark($scope1_id, "#text/0", highlight(input.text), 1, (2 | $uf__input_cursor__OR__input_text) << 1, 0)}</div>`);
			_patch_render($scope1_id, "__tests__/tags/code-block.marko_1_input_text#0:5_highlight#0:7/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_text" : "") + (_filled_guard((2 | $uf__input_cursor) << 1, 0) ? " ^highlight" : "")).slice(1), (2 | $uf__input_cursor__OR__input_text) << 1, 0);
			_scope($scope1_id, { _: ($scope0_page && _unfilled_if() || $wi__input_cursor__OR__input_text) && _scope_with_id($scope0_id) }, "__tests__/tags/code-block.marko", "4:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<span>${_html_mark($scope2_id, "#text/0", highlight(input.text), 1, (2 | $uf__input_cursor__OR__input_text) << 1, 0)}</span>`);
			_patch_render($scope2_id, "__tests__/tags/code-block.marko_2_input_text#0:5_highlight#0:7/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_text" : "") + (_filled_guard((2 | $uf__input_cursor) << 1, 0) ? " ^highlight" : "")).slice(1), (2 | $uf__input_cursor__OR__input_text) << 1, 0);
			_scope($scope2_id, { _: ($scope0_page && _unfilled_if() || $wi__input_cursor__OR__input_text) && _scope_with_id($scope0_id) }, "__tests__/tags/code-block.marko", "7:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/code-block.marko_1*shell", "__tests__/tags/code-block.marko_2*shell"], $scope0_reason, 3);
	_fill_global_subscribe("__tests__/tags/code-block.marko_0_input_cursor#3_$global_theme#8", $scope0_id, _client_guard($scope0_reason, 1));
	$fg__input_text && $cg__input_text_length && _patch_render($scope0_id, "__tests__/tags/code-block.marko_1_input_text#0:5/setup", "input_text");
	$fg__input_text && $cg__input_text_length && _patch_render($scope0_id, "__tests__/tags/code-block.marko_2_input_text#0:5/setup", "input_text");
	_filled_guard((2 | $uf__input_cursor) << 1, 0) && $cg__input_text_length && _patch_render($scope0_id, "__tests__/tags/code-block.marko_1_highlight#0:7/setup", "highlight");
	_filled_guard((2 | $uf__input_cursor) << 1, 0) && $cg__input_text_length && _patch_render($scope0_id, "__tests__/tags/code-block.marko_2_highlight#0:7/setup", "highlight");
	_scope($scope0_id, {
		input_cursor: ($ui__input_cursor__OR__input_text || _unfilled_if()) && input.cursor,
		input_text: ($scope0_page && _unfilled_if() || _write_if($scope0_reason, 1)) && ($ui__input_cursor__OR__input_text || _unfilled_if()) && input.text,
		highlight: _write_if($scope0_reason, 2) && $ui__input_cursor__OR__input_text && highlight
	}, "__tests__/tags/code-block.marko", 0, {
		input_cursor: ["input.cursor"],
		input_text: ["input.text"],
		highlight: "1:8"
	}) || ($fg__input_text && (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_cursor) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:highlight", highlight, !_server_guard((2 | $uf__input_cursor) << 1, 0)));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
function $cursor(h) {
	return h("cursor");
}
_resume("__tests__/template.marko_2/cursor", $cursor);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_early#0:3/subscribe", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_early && "__tests__/template.marko_1_input_early#0:3/subscribe", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		code_block_default({
			text: "axbx",
			cursor: {
				test: /x/g,
				content: $cursor
			}
		});
		_patch_child_end();
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko_2*content");
	_scope($scope0_id, { "ClosureScopes:input_early/4": $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures }, "__tests__/template.marko", 0);
}, 1);
