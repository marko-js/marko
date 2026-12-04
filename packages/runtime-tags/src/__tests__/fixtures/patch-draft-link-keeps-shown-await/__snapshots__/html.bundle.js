// template.marko
const $setup = [[[
	"Td",
	"a7",
	"",
	"a1"
]], ["a2"]];
_shells({
	a5: "a5;D ;<ul> </ul>",
	a6: "a6;D ;<ul> </ul>",
	a7: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, "; bDb%lD l%;<a>Next</a><p>Page <!></p><p class=status> </p><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_books = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_books__closures = /* @__PURE__ */ new Set();
	let page = input.page;
	let status = input.status;
	_html(`<a${_attr("href", `?page=${page + 1}`)}>Next</a>${_el_mark($scope0_id, "a")}<p>Page ${_text_mark($scope0_id, "b", page, 2)}</p><p class=status>${_text_mark($scope0_id, "c", status)}</p>`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.books, (books) => {
			const $scope3_id = _scope_id();
			_html(`<ul>${_text_mark($scope3_id, "a", books, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</ul>`);
			_scope($scope3_id, {});
		}, 1, 2, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_books && _subscribe(_unfilled_if($scope0_reason, 2) && $input_books__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a0", 0);
		$wi__input_books && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>skeleton</i>");
	}, void 0, "a1");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", page, 1, $scope0_reason, 0);
	_patch_let($scope0_id, "a4", status, 1, $scope0_reason, 1);
	_scope($scope0_id, {
		j: page,
		l: status,
		n: $wi__input_books && _unfilled_if($scope0_reason, 2) && $input_books__closures
	});
}, 1);
