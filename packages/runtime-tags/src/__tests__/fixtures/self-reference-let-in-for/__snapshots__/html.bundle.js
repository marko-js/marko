// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = input.items;
	_html(`<button class=add>add</button>${_el_mark($scope0_id, "a")}`);
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		let a = {
			v: item.v,
			self: _resume_scoped(() => a, "a0", $scope1_id)
		};
		_html(`<button class=row>${_text_mark($scope1_id, "b", item.v)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, { f: a });
	}, "id", $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a2");
	_scope($scope0_id, { f: items });
}, 1);
