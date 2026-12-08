// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const get = function() {
		return "v:" + input.title;
	};
	let x = get();
	_html(`<output id=out></output><button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: x });
}, 1);
