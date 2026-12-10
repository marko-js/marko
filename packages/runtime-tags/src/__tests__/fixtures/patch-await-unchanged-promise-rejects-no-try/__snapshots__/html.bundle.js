// template.marko
const $setup = [[["Pb", "a0"]]];
_shells({
	a0: "a0;D ;<p> </p>",
	a: [$setup, ";D l%;<h1> </h1><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_await($scope0_id, "b", globalThis.__AWAIT_FAILS__ ? rejectAfter(/* @__PURE__ */ new Error("nope")) : resolveAfter("ok"), (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, 0, 0, 0)}</p>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, {});
}, 1);
