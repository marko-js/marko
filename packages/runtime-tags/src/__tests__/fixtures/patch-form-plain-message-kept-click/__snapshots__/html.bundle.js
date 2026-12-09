// template.marko
_shells({
	a: "a !a1; b%b ;<ul></ul><!><button class=open>Write</button>",
	a0: "a0;D ;<li> </li>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let writing = false;
	_html("<ul>");
	_for_of(input.messages, (message) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "a", message.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</li>`);
		_scope($scope1_id, {});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=open>Write</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", writing);
	_scope($scope0_id, {});
}, 1);
