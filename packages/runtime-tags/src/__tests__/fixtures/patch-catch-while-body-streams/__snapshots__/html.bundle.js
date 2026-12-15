// template.marko
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
const $setup = [[[
	"Ta",
	"a5",
	"a4",
	"a3"
]]];
_shells({
	a6: "a6;D ;<em> </em>",
	a4: "a4",
	a5: [[[["Pb", "a6"]]], ";D l%;<p> </p><!><!>"],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", check($global$1.fail), 1, 4, 0)}</p>`);
		_await($scope1_id, "b", $global$1.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "a", v, 1, 4, 0)}</em>`);
			_scope($scope4_id, {});
		}, 1, 0, 1);
		_fill_global_subscribe("a1", $scope1_id);
		_fill_global_subscribe("a2", $scope1_id);
		_scope($scope1_id, {});
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let waited = 0;
		_html(`<button>loading ${_text_mark($scope2_id, "b", waited, 2)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a0");
		_scope($scope2_id, { c: waited });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<s>caught</s>");
	}, "a3", "a4", "a5");
	_html("</main>");
}, 1);
