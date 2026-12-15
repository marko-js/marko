// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let target = "#a";
	let hits = 0;
	let enabled = true;
	_html(`<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button>${_el_mark($scope0_id, "a")}<button id=toggle>Toggle</button>${_el_mark($scope0_id, "b")}`);
	_portal_resume($scope0_id, 0, 1, { "S1": target }, 1, "S1");
	_html(`<output>${_text_mark($scope0_id, "c", hits)}</output>`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		e: target,
		f: hits,
		g: enabled
	});
}, 1);
