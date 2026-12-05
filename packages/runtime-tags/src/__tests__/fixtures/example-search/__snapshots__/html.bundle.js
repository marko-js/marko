// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_results = _write_guard($scope0_reason, 1), $wi__input_results = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_results__closures = /* @__PURE__ */ new Set();
	let q = input.q ?? "";
	let [search, pending] = _action($scope0_id, "a1");
	_html(`<form action=/search><input${_attr_input_value($scope0_id, "b", q, _resume_scoped((_new_q) => q = _new_q, "a0", $scope0_id))} name=q>${_el_mark($scope0_id, "b")}</form>${_el_mark($scope0_id, "a")}<p${pending ? " class=pending" : ""}>Results for: ${_text_mark($scope0_id, "d", input.q, _write_guard($scope0_reason, 0) * 2)}</p>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "e", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.results, (r) => {
			const $scope3_id = _scope_id();
			_html(`<ul>${_text_mark($scope3_id, "a", r, $wg__input_results)}</ul>`);
			$wi__input_results && _scope($scope3_id, {});
		}, $wg__input_results);
		$wi__input_results && _subscribe($input_results__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		$wi__input_results && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		j: q,
		m: search,
		o: $wi__input_results && $input_results__closures
	});
}, 1);
