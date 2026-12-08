// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const go = _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "a0", $scope0_id);
	const get = () => go;
	let held = get();
	_html(`<output id=out></output><button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		d: input.title,
		g: held
	});
}, 1);
