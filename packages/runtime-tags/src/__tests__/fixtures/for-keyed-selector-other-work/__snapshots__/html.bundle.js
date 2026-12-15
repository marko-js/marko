// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let selected = null;
	let hidden = null;
	let focused = null;
	_html(`<button>select</button>${_el_mark($scope0_id, "a")}`);
	_for_to(1, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_html(`<div${selected === i ? " class=active" : ""}>${_text_mark($scope1_id, "b", selected === i ? "yes" : "no")}</div>${_el_mark($scope1_id, "a")}<div${hidden !== i ? " class=visible" : ""}></div>${_el_mark($scope1_id, "c")}<div${focused === i === false ? " class=blurred" : ""}></div>${_el_mark($scope1_id, "d")}`);
		_scope($scope1_id, {
			M: i,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "b", 1, 0);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
