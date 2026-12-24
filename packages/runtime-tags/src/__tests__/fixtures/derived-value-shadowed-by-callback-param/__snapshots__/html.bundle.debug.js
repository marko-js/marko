// template.marko
const sizes = ["S", "M"];
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = input.items;
	_html(`<button>Reverse</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		const price = "$" + item.price;
		_html(`<p>${_text_mark($scope1_id, "#text/0", sizes.map((item) => item + " " + price).join(", "))}</p>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
	}, "name", $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "2:6" });
}, 1);
