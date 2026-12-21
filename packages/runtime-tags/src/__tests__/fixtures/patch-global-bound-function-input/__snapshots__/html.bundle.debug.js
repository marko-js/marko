// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/code-block.marko": "__tests__/tags/code-block.marko;D ;<div> </div>" });
var code_block_default = _template("__tests__/tags/code-block.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_match__OR__input_text = _unfilled_if($scope0_reason, 0), $uf__input_match = _updates_from($scope0_reason, 1), $fg__input_text = _filled_guard($scope0_reason, 2), $uf__input_match__OR__input_text = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_match", input.match, !_server_guard($scope0_reason, 1));
	const { highlight } = { highlight: _bind_resume(function(text) {
		return text.replace(input.match, (m) => `<b class=${$global$1.theme}>${m}</b>`);
	}, "__tests__/tags/code-block.marko/fn/$highlight#0", $scope0_id) };
	_html(`<div>${_html_mark($scope0_id, "#text/0", highlight(input.text), 1, (2 | $uf__input_match__OR__input_text) << 1, 0)}</div>`);
	_fill_global_subscribe("__tests__/tags/code-block.marko/global/$global_theme#1", $scope0_id, _client_guard($scope0_reason, 1));
	_patch_render($scope0_id, "__tests__/tags/code-block.marko/setup/input_text+highlight#2", (($fg__input_text ? " input_text" : "") + (_filled_guard((2 | $uf__input_match) << 1, 0) ? " highlight" : "")).slice(1), (2 | $uf__input_match__OR__input_text) << 1, 0);
	_scope($scope0_id, {
		input_match: ($ui__input_match__OR__input_text || _unfilled_if()) && input.match,
		input_text: ($ui__input_match__OR__input_text || _unfilled_if()) && input.text,
		highlight: _write_if($scope0_reason, 2) && $ui__input_match__OR__input_text && highlight
	}, "__tests__/tags/code-block.marko", 0, {
		input_match: ["input.match"],
		input_text: ["input.text"],
		highlight: "1:10"
	}) || ($fg__input_text && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_match) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:highlight", highlight, !_server_guard((2 | $uf__input_match) << 1, 0)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)("D l")};${((_w0) => `<button>edit</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let text = "axbx";
	_html(`<button>edit</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	code_block_default({
		text,
		match: input.match
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/text#1", text);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
