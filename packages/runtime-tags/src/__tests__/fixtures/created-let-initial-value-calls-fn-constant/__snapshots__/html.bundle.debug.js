// template.marko
function $f(v) {
	return v;
}
_resume("__tests__/template.marko_1/f", $f);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_w = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = "a";
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "#text/0", y + input.w, _write_guard($scope0_reason, 2))}</p>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, {
				y: $wi__input_w && y,
				_: $wi__input_w && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", { y: "4:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { input_w: input.w }, "__tests__/template.marko", 0, { input_w: ["input.w"] });
}, 1);
