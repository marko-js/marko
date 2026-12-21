// template.marko
const key = "bump";
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const handlers = { [key]: _resume_scoped(function() {
		n++;
	}, "__tests__/template.marko/fn/$handlers#0", $scope0_id) };
	_html(`<button>b</button>${_el_mark($scope0_id, "#button/0")}<div>${_text_mark($scope0_id, "#text/1", n)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect/handlers#1");
	_scope($scope0_id, {
		n,
		handlers
	}, "__tests__/template.marko", 0, {
		n: "2:6",
		handlers: "3:8"
	});
}, 1);
