// template.marko
const sizes = ["S", "M"];
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = input.items;
	_html(`<button>Reverse</button>${_el_mark($scope0_id, "a")}`);
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		const price = "$" + item.price;
		_html(`<p>${_text_mark($scope1_id, "a", sizes.map((item) => item + " " + price).join(", "))}</p>`);
		_scope($scope1_id, {});
	}, "name", $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: items });
}, 1);
