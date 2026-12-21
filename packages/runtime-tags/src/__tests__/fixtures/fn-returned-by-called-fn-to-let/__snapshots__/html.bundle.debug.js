// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const go = _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/template.marko/fn/$go#0", $scope0_id);
	const get = () => go;
	let held = get();
	_html(`<output id=out></output><button class=call>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		input_title: input.title,
		held
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		held: "4:6"
	});
}, 1);
