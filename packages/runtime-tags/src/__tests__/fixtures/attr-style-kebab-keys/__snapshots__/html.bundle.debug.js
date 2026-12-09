// tags/swatch.marko
var swatch_default = _template("__tests__/tags/swatch.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_style({ "background-color": input.style.backgroundColor })}></span>${_el_mark($scope0_id, "#span/0", _write_guard($scope0_reason, 0))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/swatch.marko", 0);
});

// template.marko
const colorName = "color";
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 1), $wi__input_color = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style({
		"background-color": input.color,
		"--brandColor": input.brand,
		color: input.color
	})}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}<div${_attr_style({ [colorName]: input.color })}></div>${_el_mark($scope0_id, "#div/1", $wg__input_color)}<div style="background-color: red"></div>`);
	_set_scope_reason($wg__input_color << 1);
	const $childScope = _peek_scope_id();
	swatch_default({ style: { backgroundColor: input.color } });
	_html(`<div${input.brand ? " class=isActive" : ""}></div>${_el_mark($scope0_id, "#div/3", _write_guard($scope0_reason, 2))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_color: _write_if($scope0_reason, 2) && input.color,
		input_brand: $wi__input_color && input.brand,
		"#childScope/2": $wi__input_color && _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_color: ["input.color"],
		input_brand: ["input.brand"]
	});
}, 1);
