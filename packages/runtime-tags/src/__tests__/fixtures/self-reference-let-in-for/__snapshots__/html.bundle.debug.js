// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = input.items;
	_html(`<button class=add>add</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		let a = {
			v: item.v,
			self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope1_id)
		};
		_html(`<button class=row>${_text_mark($scope1_id, "#text/1", item.v)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, { a }, "__tests__/template.marko", "3:2", { a: "4:8" });
	}, "id", $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "1:6" });
}, 1);
