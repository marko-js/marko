// template.marko
_shells({ a: "a !a2 a3;D l b%b D ;<p> </p><div></div><!><button> </button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_label && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 0));
	let count = 0;
	const attrs = {
		title: input.label,
		onClick: _bind_resume(function() {
			console.log("clicked " + input.label);
		}, "a0", $scope0_id)
	};
	_html(`<p>${_text_mark($scope0_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</p><div`);
	_attrs_content(attrs, "b", $scope0_id, "div", 1, 0, 0, $scope0_reason, 0);
	_html(`</div>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_html(`<button>${_text_mark($scope0_id, "e", count)}</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	$fg__input_label && _patch_render($scope0_id, "a1", "h");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		h: input.label,
		i: count
	});
}, 1);
