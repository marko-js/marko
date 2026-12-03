// template.marko
function $f(v) {
	return v;
}
_resume("a0", $f);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_w = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let y = $f("a");
			_html(`<p>${_text_mark($scope1_id, "a", y + input.w, _write_guard($scope0_reason, 2))}</p>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, {
				e: $wi__input_w && y,
				_: $wi__input_w && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.w });
}, 1);
