// tags/menu.marko
var menu_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_content__closures;
	let open = true;
	_html(`<button>${_text_mark($scope0_id, "b", "collapse")}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_content__closures ||= /* @__PURE__ */ new Set();
			_if(() => {
				if (input.content) {
					const $scope2_id = _scope_id();
					_dynamic_tag($scope2_id, "a", input.content, {}, 0, 0, $wg__input_content);
					_subscribe($wi__input_content && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1", $wg__input_content);
					return 0;
				}
			}, $scope1_id, "a", $wg__input_content, $wg__input_content);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		f: input.content,
		g: open,
		h: $wi__input_content && $input_content__closures
	});
});

// template.marko
const PEOPLE = [
	"alice",
	"bob",
	"carol"
];
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	menu_default({ content: _content_resume("a0", () => {
		_scope_reason();
		_scope_id();
		forOf(PEOPLE, (person) => {
			_scope_id();
			_html(`<div>person: ${_escape(person)}</div>`);
		});
	}, $scope0_id) });
}, 1);
