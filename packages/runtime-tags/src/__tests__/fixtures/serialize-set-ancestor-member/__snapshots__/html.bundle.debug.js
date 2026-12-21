// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let checked = "pending";
	const root = (() => {
		const root = { name: "root" };
		const set = new Set();
		set.add(root);
		root.set = set;
		return root;
	})();
	_html(`<button>${_text_mark($scope0_id, "#text/1", checked)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { root }, "__tests__/template.marko", 0, { root: "2:8" });
}, 1);
