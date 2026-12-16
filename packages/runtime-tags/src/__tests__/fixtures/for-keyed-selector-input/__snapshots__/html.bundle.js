// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $rendered;
	let enabled = true;
	_html(`<button class=flip>flip</button>${_el_mark($scope0_id, "a")}<ul>`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		_html(`<li${input.selected === row.id ? " class=sel" : ""}>${_text_mark($scope1_id, "b", row.label, $wg__input_rows)}</li>${_el_mark($scope1_id, "a")}`);
		_scope($scope1_id, {
			M: row?.id,
			_: _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "b", 1, $wg__input_rows, $wg__input_rows, "</ul>", 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		f: ($wg__input_rows || $rendered) && input.selected,
		g: enabled
	});
}, 1);
