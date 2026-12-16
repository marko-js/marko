// tags/my-for.marko
var my_for_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_to(input.to, 0, 1, (num) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.content, [num], 0, 1, _write_guard($scope0_reason, 2));
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			M: _write_if($scope0_reason, 2) && num,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1));
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.content });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $rendered;
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$rendered = 1;
			my_for_default({
				to: 2,
				content: _content("a2", (i) => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html(`<button class=r>${_text_mark($scope2_id, "b", count)}</button>${_el_mark($scope2_id, "a")}`);
					_script($scope2_id, "a0");
					_subscribe($count__closures, _scope($scope2_id, {
						d: i,
						_: _scope_with_id($scope1_id)
					}), "a1");
				}, $scope1_id)
			});
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", $wg__input_show, $wg__input_show);
	_scope($scope0_id, {
		e: ($wg__input_show || $rendered) && count,
		f: $count__closures
	});
	$wg__input_show || _resume_branch($scope0_id);
}, 1);
