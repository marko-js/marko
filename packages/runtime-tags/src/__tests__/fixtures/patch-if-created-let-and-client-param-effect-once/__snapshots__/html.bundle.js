// tags/panel.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b5: "b5 !b1; D lD ;<button class=inc> </button><em> </em>",
	b6: "b6,<p>ok</p>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let n = 0;
			_html(`<button class=inc>${_text_mark($scope1_id, "b", n)}</button>${_el_mark($scope1_id, "a")}<em>${_text_mark($scope1_id, "c", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_script($scope1_id, "b1");
			$cg__input_label && _patch_render($scope1_id, "b2");
			_script($scope1_id, "b0", 1, 0, _filled_guard($scope0_reason, 1) && "^e", !$cg__input_label && "b3");
			_patch_let($scope1_id, "b4", n);
			_scope($scope1_id, {
				d: n,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b5", "b6"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b2", "e");
	_scope($scope0_id, { e: input.label }) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
