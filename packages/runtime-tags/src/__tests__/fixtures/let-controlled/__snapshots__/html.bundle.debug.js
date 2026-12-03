// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let x = input.v;
	_html(`<p>${_text_mark($scope0_id, "#text/0", x + input.w, _write_guard($scope0_reason, 0))}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_w: _write_if($scope0_reason, 1) && input.w,
		x: _write_if($scope0_reason, 2) && x
	}, "__tests__/template.marko", 0, {
		input_w: ["input.w"],
		x: "1:6"
	});
}, 1);
