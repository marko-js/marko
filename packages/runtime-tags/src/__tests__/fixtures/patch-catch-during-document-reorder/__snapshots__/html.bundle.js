// template.marko
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
const $setup = [[[
	"Ta",
	"a8",
	"a7",
	"a6"
]]];
_shells({
	a9: "a9;D ;<i> </i>",
	a2: "a2",
	a3: [[[["Pa", "a9"]]], ";b%;<!><!><!>"],
	a10: [[[[
		"Tb",
		"a3",
		"a2"
	]]], ";D l%;<em> </em><!><!>"],
	a7: "a7",
	a8: [[[["Pb", "a10"]]], ";D l%;<p> </p><!><!>"],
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
			_try($scope4_id, "b", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_await($scope5_id, "a", $global$1.nested, (nested) => {
					const $scope7_id = _scope_id();
					_html(`<i>${_text_mark($scope7_id, "a", nested, 1, 4, 0)}</i>`);
					_scope($scope7_id, {});
				}, 1, 0, 1);
				_fill_global_subscribe("a1", $scope5_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html(`nested ${_text_mark($scope6_id, "a", err.message, 2, 4, 0)}`);
				_scope($scope6_id, {});
			}, 0, "a2", "a3");
			_scope($scope4_id, {});
		}, 1, 0, 1);
		_fill_global_subscribe("a4", $scope1_id);
		_fill_global_subscribe("a5", $scope1_id);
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
	}, "a6", "a7", "a8");
	_html("</main>");
}, 1);
