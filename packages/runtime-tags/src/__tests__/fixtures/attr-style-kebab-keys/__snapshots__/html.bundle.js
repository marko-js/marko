// tags/swatch.marko
var swatch_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span${_attr_style({ "background-color": input.style.backgroundColor })}></span>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
const colorName = "color";
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 1), $wi__input_color = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style({
		"background-color": input.color,
		"--brandColor": input.brand,
		color: input.color
	})}></div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<div${_attr_style({ [colorName]: input.color })}></div>${_el_mark($scope0_id, "b", $wg__input_color)}<div style="background-color: red"></div>`);
	_set_scope_reason($wg__input_color << 1);
	const $childScope = _peek_scope_id();
	swatch_default({ style: { backgroundColor: input.color } });
	_html(`<div${input.brand ? " class=isActive" : ""}></div>${_el_mark($scope0_id, "d", _write_guard($scope0_reason, 2))}`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && input.color,
		h: $wi__input_color && input.brand,
		c: $wi__input_color && _existing_scope($childScope)
	});
}, 1);
