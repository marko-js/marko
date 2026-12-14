// template.marko
const $setup = [[["Pb", "a0"]]];
_shells({
	a0: "a0;D ;<em> </em>",
	a: [$setup, ";E l%;<main><h1> </h1><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_await($scope0_id, "b", input.promise, (value) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {});
}, 1);
