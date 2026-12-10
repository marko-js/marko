// tags/probe.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<p> </p>" });
var probe_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_opts = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_opts = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", "", 1, 0, 0)}</p>`);
	_script($scope0_id, "b0", 1, ($fg__input_opts || $fg__input_label) && ($cg__input_opts || $cg__input_label ? 2 : 1), (($fg__input_opts ? " d" : "") + ($fg__input_label ? " e" : "")).slice(1), (!$cg__input_opts || !$cg__input_label) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		d: input.opts,
		e: input.label
	}) || ($fg__input_opts && _patch_write($scope0_id, "xd", input.opts, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)("D l")};${$template}`] });
function $opts(label) {
	return `${label}!`;
}
_resume("a0", $opts);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	probe_default({
		label: input.label,
		opts: {
			kind: "x",
			describe: $opts
		}
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
