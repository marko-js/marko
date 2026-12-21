// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_delayed = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_delayed__closures = /* @__PURE__ */ new Set();
	let first = input.name;
	_html(`<button>${_text_mark($scope0_id, "b", first)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.delayed, (name) => {
			const $scope3_id = _scope_id();
			let second = name;
			_html(`<button>${_text_mark($scope3_id, "b", second)}</button>${_el_mark($scope3_id, "a")}`);
			_script($scope3_id, "a3");
			_scope($scope3_id, { e: second });
		});
		$wi__input_delayed && _subscribe($input_delayed__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		$wi__input_delayed && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a2");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		h: first,
		i: $wi__input_delayed && $input_delayed__closures
	});
}, 1);
