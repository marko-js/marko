// tags/code-block.marko
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b3: "b3;D ;<div> </div>",
	b4: "b4;D ;<span> </span>"
});
var code_block_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_cursor__OR__input_text = _updates_from($scope0_reason, 0), $uf__input_cursor = _updates_from($scope0_reason, 1), $wi__input_cursor__OR__input_text = _write_if($scope0_reason, 0), $ui__input_cursor__OR__input_text = _unfilled_if($scope0_reason, 0), $fg__input_text = _filled_guard($scope0_reason, 2), $cg__input_text_length = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_cursor__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xd", input.cursor, !_server_guard($scope0_reason, 1));
	const highlight = _bind_resume(function(text) {
		return text.replace(input.cursor.test, (m) => `<b class=${$global$1.theme}>${input.cursor.content((s) => s)}</b>`);
	}, "b0", $scope0_id);
	_if(() => {
		if (input.text.length > 2) {
			const $scope1_id = _scope_id();
			_html(`<div>${_html_mark($scope1_id, "a", highlight(input.text), 1, (2 | $uf__input_cursor__OR__input_text) << 1, 0)}</div>`);
			_patch_render($scope1_id, "b1", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard((2 | $uf__input_cursor) << 1, 0) ? " ^g" : "")).slice(1), (2 | $uf__input_cursor__OR__input_text) << 1, 0);
			_scope($scope1_id, { _: ($scope0_page && _unfilled_if() || $wi__input_cursor__OR__input_text) && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<span>${_html_mark($scope2_id, "a", highlight(input.text), 1, (2 | $uf__input_cursor__OR__input_text) << 1, 0)}</span>`);
			_patch_render($scope2_id, "b2", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard((2 | $uf__input_cursor) << 1, 0) ? " ^g" : "")).slice(1), (2 | $uf__input_cursor__OR__input_text) << 1, 0);
			_scope($scope2_id, { _: ($scope0_page && _unfilled_if() || $wi__input_cursor__OR__input_text) && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["b3", "b4"], $scope0_reason, 3);
	_fill_global_subscribe("b5", $scope0_id, _client_guard($scope0_reason, 1));
	$fg__input_text && $cg__input_text_length && _patch_render($scope0_id, "b6", "e");
	$fg__input_text && $cg__input_text_length && _patch_render($scope0_id, "b7", "e");
	_filled_guard((2 | $uf__input_cursor) << 1, 0) && $cg__input_text_length && _patch_render($scope0_id, "b8", "g");
	_filled_guard((2 | $uf__input_cursor) << 1, 0) && $cg__input_text_length && _patch_render($scope0_id, "b9", "g");
	_scope($scope0_id, {
		d: ($ui__input_cursor__OR__input_text || _unfilled_if()) && input.cursor,
		e: ($scope0_page && _unfilled_if() || _write_if($scope0_reason, 1)) && ($ui__input_cursor__OR__input_text || _unfilled_if()) && input.text,
		g: _write_if($scope0_reason, 2) && $ui__input_cursor__OR__input_text && highlight
	}) || ($fg__input_text && (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && _patch_write($scope0_id, "xe", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_cursor) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xg", highlight, !_server_guard((2 | $uf__input_cursor) << 1, 0)));
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a2: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
function $cursor(h) {
	return h("cursor");
}
_resume("a0", $cursor);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a1", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		code_block_default({
			text: "axbx",
			cursor: {
				test: /x/g,
				content: $cursor
			}
		});
		_patch_child_end();
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, 0, "a2");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
