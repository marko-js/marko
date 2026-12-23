// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "Ann";
	_html(`<button>${_text_mark($scope0_id, "#text/1", name)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const Item = { content: _content("__tests__/template.marko/content#1", ({ icon, ...rest }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<p>${_escape(String(rest.icon?.label))}</p>`);
	}, $scope0_id) };
	Item.content({ icon: attrTag({}) });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { name }, "__tests__/template.marko", 0, { name: "1:6" });
}, 1);
