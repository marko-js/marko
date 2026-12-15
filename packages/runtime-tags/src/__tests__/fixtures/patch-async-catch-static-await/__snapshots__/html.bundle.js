// template.marko
function fail() {
	return Promise.reject(/* @__PURE__ */ new Error("down"));
}
const $setup = [[[
	"Tb",
	"a1",
	"a0"
]]];
_shells({
	a2: "a2;D ;<em> </em>",
	a0: "a0",
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, ";E l%;<main><p> </p><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", fail(), (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", v, 0, 0, 0)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, 0, 0);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<p>oops</p>");
	}, 0, "a0", "a1");
	_html("</main>");
	_scope($scope0_id, {});
}, 1);
