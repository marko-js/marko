// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#3/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><a href=/next>link</a>${_el_mark($scope0_id, "#a/1")}<form action=/next><button>submit</button></form>${_el_mark($scope0_id, "#form/2")}`);
	_script($scope0_id, "__tests__/template.marko_0_go#4");
	_scope($scope0_id, { go }, "__tests__/template.marko", 0, { go: "1:10" });
}, 1);
