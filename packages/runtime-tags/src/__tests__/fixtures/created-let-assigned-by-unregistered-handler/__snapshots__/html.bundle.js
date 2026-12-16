// tags/label.marko
var label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", typeof input.onHide, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $rendered;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$rendered = 1;
			let y = input.v;
			label_default({ onHide: function() {
				y = "z";
			} });
			_html(`<p>${_text_mark($scope1_id, "b", y + input.w)}</p>`);
			_scope($scope1_id, {
				c: _write_if($scope0_reason, 2) && y,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 0), $wg__input_show);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && input.v,
		f: ($wg__input_show || $rendered) && input.w
	});
}, 1);
