// tags/code-block.marko
const $template = "<div> </div>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<div> </div>" });
var code_block_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_match__OR__input_text = _unfilled_if($scope0_reason, 0), $uf__input_match = _updates_from($scope0_reason, 1), $fg__input_text = _filled_guard($scope0_reason, 2), $uf__input_match__OR__input_text = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.match, !_server_guard($scope0_reason, 1));
	const highlight = _bind_resume(function(text) {
		return text.replace(input.match, (m) => `<b class=${$global$1.user.theme}>${m}</b>`);
	}, "b0", $scope0_id);
	const theme = _resume_scoped(function() {
		return $global$1.user.theme;
	}, "b1", $scope0_id);
	const locale = _resume_scoped(function() {
		return $global$1.locale;
	}, "b2", $scope0_id);
	_html(`<div>${_html_mark($scope0_id, "a", highlight(input.text), 1, (2 | $uf__input_match__OR__input_text) << 1, 0)}</div>`);
	_fill_global_subscribe("b3", $scope0_id, _client_guard($scope0_reason, 1));
	_fill_global_subscribe("b4", $scope0_id);
	_fill_global_subscribe("b5", $scope0_id);
	_script($scope0_id, "b6", 1, 1);
	_script($scope0_id, "b7", 1, 1);
	_script($scope0_id, "b8", 1, _filled_guard((2 | $uf__input_match) << 1, 0));
	_patch_render($scope0_id, "b9", (($fg__input_text ? " f" : "") + (_filled_guard((2 | $uf__input_match) << 1, 0) ? " g" : "")).slice(1), (2 | $uf__input_match__OR__input_text) << 1, 0);
	_scope($scope0_id, {
		d: input.match,
		f: ($ui__input_match__OR__input_text || _unfilled_if()) && input.text,
		g: highlight,
		i: theme,
		j: locale
	}) || ($fg__input_text && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xf", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_match) << 1, 0) && _patch_write($scope0_id, "xg", highlight, !_server_guard((2 | $uf__input_match) << 1, 0)), _patch_write($scope0_id, "xi", theme), _patch_write($scope0_id, "xj", locale));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>edit</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let text = "axbx";
	_html(`<button>edit</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	code_block_default({
		text,
		match: /x/g
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", text);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
