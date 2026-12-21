// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let selected = null;
	let hidden = null;
	let focused = null;
	_html(`<button>select</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_to(1, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_html(`<div${selected === i ? " class=active" : ""}>${_text_mark($scope1_id, "#text/1", selected === i ? "yes" : "no")}</div>${_el_mark($scope1_id, "#div/0")}<div${hidden !== i ? " class=visible" : ""}></div>${_el_mark($scope1_id, "#div/2")}<div${focused === i === false ? " class=blurred" : ""}></div>${_el_mark($scope1_id, "#div/3")}`);
		_scope($scope1_id, {
			"#LoopKey": i,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "5:2", { "#LoopKey": "5:6" });
	}, 0, $scope0_id, "#text/1", 1, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
