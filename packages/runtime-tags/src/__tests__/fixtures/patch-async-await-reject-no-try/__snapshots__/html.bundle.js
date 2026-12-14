// template.marko
const $setup = [[["Pa", "a0"]]];
_shells({
	a0: "a0;D ;<em> </em>",
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_await($scope0_id, "a", input.promise, (value) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_html("</main>");
}, 1);
