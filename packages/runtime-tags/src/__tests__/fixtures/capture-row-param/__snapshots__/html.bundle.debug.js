// tags/label.marko
var label_default = _template("__tests__/tags/label.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/label.marko/effect/get#0");
	_scope($scope0_id, { get: input.get }, "__tests__/tags/label.marko", 0, { get: "1:10" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id();
		label_default({ get: _resume_scoped(function() {
			return item.label;
		}, "__tests__/template.marko/fn/$get#0", $scope1_id) });
		_scope($scope1_id, {
			item_label: item?.label,
			"#childScope/0": $wi__input_items && _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { item_label: ["item.label", "1:6"] });
	}, "id", $scope0_id, "#text/0", $wg__input_items, $wg__input_items, 0, 0, 1);
	$wi__input_items && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
