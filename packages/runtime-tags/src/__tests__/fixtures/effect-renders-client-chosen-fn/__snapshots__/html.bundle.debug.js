// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let upper = false;
	const up = _resume_scoped(() => "U" + input.title, "__tests__/template.marko_0/up", $scope0_id);
	const low = _resume_scoped(() => "l" + input.title, "__tests__/template.marko_0/low", $scope0_id);
	const pick = upper ? up : low;
	_html(`<output>${_text_mark($scope0_id, "#text/0", pick())}</output><button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_pick#9");
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		up,
		low,
		pick
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		up: "2:8",
		low: "3:8",
		pick: "4:8"
	});
}, 1);
