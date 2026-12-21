// template.marko
function $g() {
	return "none";
}
_resume("__tests__/template.marko/fn/$g#2", $g);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let upper = false;
	const up = _resume_scoped(() => "U" + input.title, "__tests__/template.marko/fn/$up#0", $scope0_id);
	const low = _resume_scoped(() => "l" + input.title, "__tests__/template.marko/fn/$low#1", $scope0_id);
	const Show = { content: _content("__tests__/template.marko/content#4", ({ get }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const g = get ?? $g;
		_html(`<output></output>${_el_mark($scope1_id, "#output/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/g#5");
		_scope($scope1_id, { g }, "__tests__/template.marko", "4:2", { g: "5:10" });
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	Show.content({ get: upper ? up : low });
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		up,
		low,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		up: "2:8",
		low: "3:8"
	});
}, 1);
