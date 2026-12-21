// tags/code-block.marko
const $template = "<div> </div>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<div> </div>" });
var code_block_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_match__OR__input_text = _unfilled_if($scope0_reason, 0), $uf__input_match = _updates_from($scope0_reason, 1), $fg__input_text = _filled_guard($scope0_reason, 2), $uf__input_match__OR__input_text = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xd", input.match, !_server_guard($scope0_reason, 1));
	const { highlight } = { highlight: _bind_resume(function(text) {
		return text.replace(input.match, (m) => `<b class=${$global$1.theme}>${m}</b>`);
	}, "b0", $scope0_id) };
	_html(`<div>${_html_mark($scope0_id, "a", highlight(input.text), 1, (2 | $uf__input_match__OR__input_text) << 1, 0)}</div>`);
	_fill_global_subscribe("b1", $scope0_id, _client_guard($scope0_reason, 1));
	_patch_render($scope0_id, "b2", (($fg__input_text ? " f" : "") + (_filled_guard((2 | $uf__input_match) << 1, 0) ? " h" : "")).slice(1), (2 | $uf__input_match__OR__input_text) << 1, 0);
	_scope($scope0_id, {
		d: ($ui__input_match__OR__input_text || _unfilled_if()) && input.match,
		f: ($ui__input_match__OR__input_text || _unfilled_if()) && input.text,
		h: _write_if($scope0_reason, 2) && $ui__input_match__OR__input_text && highlight
	}) || ($fg__input_text && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xf", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_match) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", highlight, !_server_guard((2 | $uf__input_match) << 1, 0)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>edit</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let text = "axbx";
	_html(`<button>edit</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	code_block_default({
		text,
		match: input.match
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", text);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
