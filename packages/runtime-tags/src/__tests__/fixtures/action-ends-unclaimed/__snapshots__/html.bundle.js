// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "a0");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><a href=/next>link</a>${_el_mark($scope0_id, "b")}<form action=/next><button>submit</button></form>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { e: go });
}, 1);
