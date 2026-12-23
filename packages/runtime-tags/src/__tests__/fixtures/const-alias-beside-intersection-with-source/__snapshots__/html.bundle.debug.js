// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	const total = count * 2;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}<b>${_text_mark($scope0_id, "#text/1", total)}</b><p>${_text_mark($scope0_id, "#text/2", total + " for " + count)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
