// template.marko
function $f(v) {
	return v;
}
_resume("a0", $f);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = input.v;
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "a", y + input.w, _write_guard($scope0_reason, 3))}</p><span>${_escape(f(x))}</span>`);
			_write_if($scope0_reason, 1) && _scope($scope1_id, {
				f: _write_if($scope0_reason, 3) && y,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 1), _write_guard($scope0_reason, 2));
	_write_if($scope0_reason, 2) && _scope($scope0_id, {
		e: input.v,
		f: input.w
	});
}, 1);
